import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test, { after } from 'node:test';

const tempDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'mystudyquest-material-errors-'));
process.env.DB_PATH = path.join(tempDirectory, 'materials.sqlite3');
process.env.MATERIAL_STORAGE_DIR = path.join(tempDirectory, 'private');
process.env.SESSION_SECRET = 'material-errors-test-session-secret';
process.env.LLM_API_KEY = 'test-material-errors-api-key';

const [{ app }, { db }, materialErrors] = await Promise.all([
  import('../server/index.js'),
  import('../server/db.js'),
  import('../server/services/material-errors.js'),
]);
const server = app.listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}/api`;
after(async () => {
  await new Promise((resolve) => server.close(resolve));
  db.close();
  await fs.rm(tempDirectory, { recursive: true, force: true });
});

test('known material processing failures have short Kazakh summaries and redact secrets', () => {
  assert.equal(materialErrors.materialErrorSummary('EMBEDDING_NOT_CONFIGURED', 'embedding'), 'ИИ кілті жоқ');
  assert.equal(materialErrors.materialErrorSummary('EMBEDDING_CONNECTION_FAILED', 'embedding'), 'Қосылу қатесі');
  assert.equal(materialErrors.materialErrorSummary('MATERIAL_PROCESSING_FAILED', 'text_extraction'), 'Мәтінді оқу мүмкін болмады');
  const details = materialErrors.materialErrorDetails(
    new Error(`Құпия токен ${process.env.LLM_API_KEY}`),
  );
  assert.equal(details.message, 'Құпия токен [REDACTED]');
});

test('embedding quota failures are persisted with stage, localized for users, and redacted in logs', async (t) => {
  const previousFetch = globalThis.fetch;
  const previousConsoleError = console.error;
  const logged = [];
  globalThis.fetch = async (input, options) => {
    if (String(input).endsWith('/embeddings')) {
      return new Response(JSON.stringify({
        error: {
          code: 'insufficient_quota',
          message: `Private provider details: ${process.env.LLM_API_KEY}`,
        },
      }), { status: 429, headers: { 'Content-Type': 'application/json' } });
    }
    return previousFetch(input, options);
  };
  console.error = (...args) => logged.push(args);
  t.after(() => {
    globalThis.fetch = previousFetch;
    console.error = previousConsoleError;
  });

  const registered = await fetch(`${baseUrl}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'material-errors@example.test',
      password: 'valid-password',
      displayName: 'Material Error Test',
    }),
  });
  assert.equal(registered.status, 201, await registered.text());
  const cookie = registered.headers.get('set-cookie')?.split(';', 1)[0] || '';
  const contents = Buffer.from('Бұл мәтін chunking кезеңінен өтіп, embedding сервисіне жіберіледі.');
  const metadata = `name ${Buffer.from('embedding-failure.txt').toString('base64')}`;
  const created = await fetch(`${baseUrl}/material-uploads`, {
    method: 'POST',
    headers: {
      Cookie: cookie,
      'Tus-Resumable': '1.0.0',
      'Upload-Length': String(contents.length),
      'Upload-Metadata': metadata,
    },
  });
  assert.equal(created.status, 201);
  const uploadUrl = new URL(created.headers.get('location'), `${baseUrl}/`).toString();
  const uploaded = await fetch(uploadUrl, {
    method: 'PATCH',
    headers: {
      Cookie: cookie,
      'Tus-Resumable': '1.0.0',
      'Upload-Offset': '0',
      'Content-Type': 'application/offset+octet-stream',
    },
    body: contents,
  });
  assert.equal(uploaded.status, 204);

  let result;
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const response = await fetch(`${baseUrl}/materials`, { headers: { Cookie: cookie } });
    result = await response.json();
    if (result.files[0]?.status === 'error') break;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  const file = result.files[0];
  assert.equal(file.status, 'error');
  assert.equal(file.errorStage, 'embedding');
  assert.equal(file.error, 'OpenAI балансы жеткіліксіз');

  const stored = db.prepare(`
    SELECT error_code, error_stage, error_message
    FROM material_files WHERE id=?
  `).get(file.id);
  assert.equal(stored.error_code, 'EMBEDDING_INSUFFICIENT_QUOTA');
  assert.equal(stored.error_stage, 'embedding');
  assert.match(stored.error_message, /insufficient_quota/);
  assert.ok(logged.length > 0);
  assert.ok(!JSON.stringify(logged).includes(process.env.LLM_API_KEY));
  assert.ok(!stored.error_message.includes(process.env.LLM_API_KEY));
});
