import fs from 'node:fs';
import fsp from 'node:fs/promises';
import yauzl from 'yauzl';

export const MATERIAL_EXTENSIONS = new Set([
  'pdf', 'docx', 'pptx', 'txt', 'md', 'epub', 'csv', 'mp3', 'mp4', 'jpg', 'jpeg', 'png',
]);

export function sanitizeMaterialName(value) {
  const basename = String(value || '').replace(/\\/g, '/').split('/').pop() || 'material';
  return basename
    .normalize('NFC')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/[<>:"|?*]/g, '_')
    .replace(/^\.+/, '')
    .trim()
    .slice(0, 180) || 'material';
}

function openZip(zipPath) {
  return new Promise((resolve, reject) => {
    yauzl.open(zipPath, { lazyEntries: true, autoClose: true }, (error, zip) => {
      if (error) reject(error);
      else resolve(zip);
    });
  });
}

async function zipContains(zipPath, expectedEntry, expectedMimetype = null) {
  const zip = await openZip(zipPath);
  return new Promise((resolve, reject) => {
    let found = false;
    zip.on('entry', (entry) => {
      if (entry.fileName === expectedEntry) {
        if (!expectedMimetype) {
          found = true;
          zip.close();
          resolve(true);
          return;
        }
        zip.openReadStream(entry, (error, stream) => {
          if (error) {
            reject(error);
            return;
          }
          let value = '';
          stream.on('data', (part) => { value += part.toString(); });
          stream.on('end', () => {
            found = value === expectedMimetype;
            zip.close();
            resolve(found);
          });
        });
        return;
      }
      zip.readEntry();
    });
    zip.on('end', () => resolve(found));
    zip.on('error', reject);
    zip.readEntry();
  });
}

async function readPrefix(filePath, length = 8192) {
  const handle = await fsp.open(filePath, 'r');
  try {
    const buffer = Buffer.alloc(length);
    const { bytesRead } = await handle.read(buffer, 0, length, 0);
    return buffer.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

export async function detectAndValidateMaterial(filePath, extension) {
  const prefix = await readPrefix(filePath);
  const ext = extension.toLowerCase();
  if (!MATERIAL_EXTENSIONS.has(ext)) {
    throw Object.assign(new Error('Бұл файл түріне рұқсат жоқ.'), { code: 'UNSUPPORTED_FILE_TYPE', status: 415 });
  }
  const signature = prefix.subarray(0, 12);
  const valid = {
    pdf: prefix.subarray(0, 5).toString('ascii') === '%PDF-',
    docx: prefix.subarray(0, 2).toString() === 'PK' && await zipContains(filePath, 'word/document.xml'),
    pptx: prefix.subarray(0, 2).toString() === 'PK' && await zipContains(filePath, 'ppt/presentation.xml'),
    epub: prefix.subarray(0, 2).toString() === 'PK' && await zipContains(filePath, 'mimetype', 'application/epub+zip'),
    mp3: prefix.subarray(0, 3).toString('ascii') === 'ID3' || (prefix[0] === 0xff && (prefix[1] & 0xe0) === 0xe0),
    mp4: prefix.subarray(4, 8).toString('ascii') === 'ftyp',
    jpg: signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff,
    jpeg: signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff,
    png: signature.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    txt: isUtf8Text(prefix),
    md: isUtf8Text(prefix),
    csv: isUtf8Text(prefix),
  }[ext];
  if (!valid) {
    throw Object.assign(new Error('Файл кеңейтімі мен ішкі мазмұны сәйкес емес немесе файл бүлінген.'), {
      code: 'INVALID_FILE_CONTENT',
      status: 400,
    });
  }
  const stat = await fsp.stat(filePath);
  if (!stat.isFile()) throw Object.assign(new Error('Жүктелген файл табылмады.'), { code: 'UPLOAD_FILE_NOT_FOUND', status: 400 });
  await fsp.chmod(filePath, 0o600);
  return {
    type: ext === 'jpeg' ? 'jpg' : ext,
    mimeType: ({
      pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', epub: 'application/epub+zip',
      mp3: 'audio/mpeg', mp4: 'video/mp4', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
      csv: 'text/csv', md: 'text/markdown', txt: 'text/plain',
    })[ext],
  };
}

function isUtf8Text(buffer) {
  if (buffer.includes(0)) return false;
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(buffer);
    return true;
  } catch {
    return false;
  }
}

export function createReadStream(filePath) {
  return fs.createReadStream(filePath);
}
