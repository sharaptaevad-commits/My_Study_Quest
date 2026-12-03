import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Server } from '@tus/server';
import { FileStore } from '@tus/file-store';
import { db } from '../db.js';
import { MATERIAL_EXTENSIONS, detectAndValidateMaterial, sanitizeMaterialName } from './material-file-type.js';
import { enqueueMaterial } from './material-queue.js';
import { logMaterialError } from './material-errors.js';

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const storageRoot = path.resolve(process.env.MATERIAL_STORAGE_DIR || path.join(serverDirectory, '..', 'data', 'private-materials'));
const uploadDirectory = path.join(storageRoot, 'tus');
fs.mkdirSync(uploadDirectory, { recursive: true, mode: 0o700 });
fs.chmodSync(storageRoot, 0o700);
fs.chmodSync(uploadDirectory, 0o700);

function gbToBytes(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed * 1024 ** 3) : fallback * 1024 ** 3;
}

export const MAX_FILE_BYTES = gbToBytes(process.env.MAX_FILE_SIZE_GB, 5);
export const USER_QUOTA_BYTES = gbToBytes(process.env.USER_QUOTA_GB, 20);
export const MAX_FILE_SIZE_GB = MAX_FILE_BYTES / 1024 ** 3;

function userFromTusRequest(request) {
  return request?.runtime?.node?.req?.user || null;
}

function tusError(status, body, code) {
  return { status_code: status, body, code };
}

function extensionForName(name) {
  return path.extname(name).slice(1).toLowerCase();
}

function uploadPath(id) {
  if (!/^[a-f0-9-]{36}$/i.test(id)) throw new Error('Invalid internal upload identifier.');
  return path.join(uploadDirectory, id);
}

function userStorageBytes(userId) {
  return db.prepare(`
    SELECT COALESCE(SUM(size), 0) AS total
    FROM material_files
    WHERE user_id = ? AND status != 'error'
  `).get(userId).total;
}

export const tusServer = new Server({
  path: '/api/material-uploads',
  datastore: new FileStore({ directory: uploadDirectory, expirationPeriodInMilliseconds: 14 * 24 * 60 * 60 * 1000 }),
  maxSize: (request) => {
    const user = userFromTusRequest(request);
    if (!user) return 0;
    return Math.min(MAX_FILE_BYTES, USER_QUOTA_BYTES);
  },
  namingFunction: () => randomUUID(),
  onIncomingRequest(request, uploadId) {
    const user = userFromTusRequest(request);
    if (!user) throw tusError(401, 'Жүйеге кіріңіз.', 'AUTHENTICATION_REQUIRED');
    const method = request.method.toUpperCase();
    if (method === 'POST') return;
    const file = db.prepare('SELECT user_id FROM material_files WHERE id = ?').get(uploadId);
    if (!file || file.user_id !== user.id) throw tusError(404, 'Файл табылмады.', 'MATERIAL_NOT_FOUND');
  },
  async onUploadCreate(request, upload) {
    const user = userFromTusRequest(request);
    if (!user) throw tusError(401, 'Жүйеге кіріңіз.', 'AUTHENTICATION_REQUIRED');
    const name = sanitizeMaterialName(upload.metadata?.name || 'material');
    const extension = extensionForName(name);
    if (!MATERIAL_EXTENSIONS.has(extension)) {
      throw tusError(415, 'Бұл файл түріне рұқсат жоқ.', 'UNSUPPORTED_FILE_TYPE');
    }
    const size = Number(upload.size);
    if (!Number.isSafeInteger(size) || size < 1 || size > MAX_FILE_BYTES) {
      throw tusError(413, `Файл көлемі ${MAX_FILE_SIZE_GB} ГБ-тан аспауы керек.`, 'FILE_TOO_LARGE');
    }
    if (userStorageBytes(user.id) + size > USER_QUOTA_BYTES) {
      throw tusError(413, 'Сақтау орны жеткіліксіз. Артық файлдарды өшіріп, қайта көріңіз.', 'USER_QUOTA_EXCEEDED');
    }
    const id = upload.id;
    const now = new Date().toISOString();
    db.prepare(`
      INSERT INTO material_files (id, user_id, name, size, type, status, is_syllabus, storage_path, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'uploading', ?, ?, ?, ?)
    `).run(
      id, user.id, name, size, extension, upload.metadata?.syllabus === 'true' ? 1 : 0,
      uploadPath(id), now, now,
    );
    return { metadata: { ...upload.metadata, name, type: extension } };
  },
  async onUploadFinish(_request, upload) {
    const file = db.prepare('SELECT * FROM material_files WHERE id = ?').get(upload.id);
    if (!file) throw tusError(404, 'Файл метадерегі табылмады.', 'MATERIAL_NOT_FOUND');
    try {
      await detectAndValidateMaterial(file.storage_path, file.type);
      const now = new Date().toISOString();
      db.prepare('UPDATE material_files SET status=?, updated_at=? WHERE id=?').run('uploaded', now, file.id);
      enqueueMaterial(file.id);
      return { status_code: 204 };
    } catch (error) {
      const now = new Date().toISOString();
      const details = logMaterialError(file.id, 'file_validation', error);
      const diagnostic = `file_validation [${details.code}]: ${details.message}`;
      db.prepare('UPDATE material_files SET status=?, error_message=?, error_code=?, error_stage=?, updated_at=? WHERE id=?')
        .run('error', diagnostic, details.code, 'file_validation', now, file.id);
      await tusServer.datastore.remove(file.id).catch(() => {});
      throw tusError(error.status || 400, error.message || 'Файл мазмұны жарамсыз.', error.code || 'INVALID_FILE_CONTENT');
    }
  },
});

export function tusUploadMiddleware(req, res, next) {
  if (!req.path.startsWith('/api/material-uploads')) return next();
  tusServer.handle(req, res).catch(next);
}

export async function removeStoredMaterial(file) {
  const target = uploadPath(file.id);
  await tusServer.datastore.remove(file.id).catch(async (error) => {
    if (error?.code !== 'ERR_FILE_NOT_FOUND' && error?.status_code !== 404) throw error;
  });
  await fsp.unlink(target).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
}
