import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test, { after } from 'node:test';
import JSZip from 'jszip';

const tempDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'mystudyquest-materials-'));
const databasePath = path.join(tempDirectory, 'materials.sqlite3');
const storagePath = path.join(tempDirectory, 'private');
process.env.DB_PATH = databasePath;
process.env.MATERIAL_STORAGE_DIR = storagePath;
process.env.SESSION_SECRET = 'materials-test-session-secret';
process.env.TEACHER_INVITE_CODE = 'materials-teacher-secret';
process.env.LLM_API_KEY = 'test-embedding-key';
process.env.USER_QUOTA_GB = '0.0000005';

const [{ app }, { db }, fileType] = await Promise.all([
  import('../server/index.js'),
  import('../server/db.js'),
  import('../server/services/material-file-type.js'),
]);
const server = app.listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}/api`;
after(async () => {
  await new Promise((resolve) => server.close(resolve));
  db.close();
  await fs.rm(tempDirectory, { recursive: true, force: true });
});

function cookieFrom(response) {
  return response.headers.get('set-cookie')?.split(';', 1)[0] || '';
}

async function register(email, displayName) {
  const response = await fetch(`${baseUrl}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'valid-password', displayName }),
  });
  assert.equal(response.status, 201);
  return cookieFrom(response);
}

test('resumable tus uploads stream into owner-scoped material records and queue processing', async (t) => {
  const oldFetch = globalThis.fetch;
  const firstUserCookie = await register('materials-one@example.test', 'Student One');
  const secondUserCookie = await register('materials-two@example.test', 'Student Two');
  globalThis.fetch = async (input, options) => {
    if (String(input).endsWith('/embeddings')) {
      const request = JSON.parse(options.body);
      return new Response(JSON.stringify({
        data: request.input.map((_, index) => ({ index, embedding: [1, 0] })),
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return oldFetch(input, options);
  };
  t.after(() => { globalThis.fetch = oldFetch; });

  const contents = Buffer.from('Бұл мәтін материалдар кезегінде бөлшектерге бөлініп өңделуі керек. ' +
    'Embedding іздеуі файлдың толық мазмұнын емес, жеке мәтін үзінділерін қолданады.');
  const metadata = [
    `name ${Buffer.from('library-notes.txt').toString('base64')}`,
    `filetype ${Buffer.from('text/plain').toString('base64')}`,
    `syllabus ${Buffer.from('false').toString('base64')}`,
  ].join(',');
  const created = await fetch(`${baseUrl}/material-uploads`, {
    method: 'POST',
    headers: {
      Cookie: firstUserCookie,
      'Tus-Resumable': '1.0.0',
      'Upload-Length': String(contents.length),
      'Upload-Metadata': metadata,
    },
  });
  assert.equal(created.status, 201, await created.text());
  const uploadUrl = new URL(created.headers.get('location'), `${baseUrl}/`).toString();
  const uploaded = await fetch(uploadUrl, {
    method: 'PATCH',
    headers: {
      Cookie: firstUserCookie,
      'Tus-Resumable': '1.0.0',
      'Upload-Offset': '0',
      'Content-Type': 'application/offset+octet-stream',
    },
    body: contents,
  });
  assert.equal(uploaded.status, 204);

  let ownerResult;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const response = await fetch(`${baseUrl}/materials`, { headers: { Cookie: firstUserCookie } });
    ownerResult = await response.json();
    if (ownerResult.files[0]?.status === 'ready') break;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.equal(ownerResult.files.length, 1);
  assert.equal(ownerResult.files[0].name, 'library-notes.txt');
  assert.equal(ownerResult.files[0].status, 'ready');
  assert.ok(ownerResult.storage.usedBytes >= contents.length);
  assert.ok(db.prepare('SELECT COUNT(*) AS count FROM material_chunks WHERE file_id=?').get(ownerResult.files[0].id).count > 0);

  const otherUserResult = await fetch(`${baseUrl}/materials`, { headers: { Cookie: secondUserCookie } });
  assert.deepEqual((await otherUserResult.json()).files, []);
  const otherUserCannotResume = await fetch(uploadUrl, {
    method: 'HEAD',
    headers: { Cookie: secondUserCookie, 'Tus-Resumable': '1.0.0' },
  });
  assert.equal(otherUserCannotResume.status, 404);
  const unauthenticated = await fetch(uploadUrl, { method: 'HEAD', headers: { 'Tus-Resumable': '1.0.0' } });
  assert.equal(unauthenticated.status, 401);

  const overQuota = await fetch(`${baseUrl}/material-uploads`, {
    method: 'POST',
    headers: {
      Cookie: firstUserCookie,
      'Tus-Resumable': '1.0.0',
      'Upload-Length': '400',
      'Upload-Metadata': `name ${Buffer.from('extra.txt').toString('base64')}`,
    },
  });
  assert.equal(overQuota.status, 413);
  assert.match(await overQuota.text(), /Сақтау орны жеткіліксіз/);
});

test('material validation checks filename sanitizing and actual signatures', async () => {
  assert.equal(fileType.sanitizeMaterialName('../../secret.txt'), 'secret.txt');
  const textPath = path.join(tempDirectory, 'valid.txt');
  await fs.writeFile(textPath, 'Оқуға болатын UTF-8 мәтін');
  assert.equal((await fileType.detectAndValidateMaterial(textPath, 'txt')).type, 'txt');
  const falsePdfPath = path.join(tempDirectory, 'false.pdf');
  await fs.writeFile(falsePdfPath, 'This is not a PDF, only text.');
  await assert.rejects(fileType.detectAndValidateMaterial(falsePdfPath, 'pdf'), { code: 'INVALID_FILE_CONTENT' });

  const zip = new JSZip();
  zip.file('word/document.xml', '<document/>');
  const docxPath = path.join(tempDirectory, 'real.docx');
  await fs.writeFile(docxPath, await zip.generateAsync({ type: 'nodebuffer' }));
  assert.equal((await fileType.detectAndValidateMaterial(docxPath, 'docx')).type, 'docx');
});
