import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import Database from 'better-sqlite3';

const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'semester-quest-auth-'));
const databasePath = path.join(tempDirectory, 'legacy.sqlite3');
const legacyUserId = 'legacy-student';
const sessionSecret = 'test-session-secret';

const legacyDb = new Database(databasePath);
legacyDb.exec(fs.readFileSync(new URL('../server/db/schema.sql', import.meta.url), 'utf8'));
legacyDb.prepare('INSERT INTO users (id, total_xp, level, created_at) VALUES (?, 45, 1, ?)').run(legacyUserId, new Date().toISOString());
legacyDb.prepare(`
  INSERT INTO documents (id, user_id, filename, mime_type, file_size, file_data, status, progress, progress_step, created_at)
  VALUES ('legacy-document', ?, 'legacy.txt', 'text/plain', 4, ?, 'ready', 100, 'ready', ?)
`).run(legacyUserId, Buffer.from('text'), new Date().toISOString());
legacyDb.prepare(`
  INSERT INTO courses (id, document_id, user_id, title, status, created_at)
  VALUES ('legacy-course', 'legacy-document', ?, 'Legacy course', 'ready', ?)
`).run(legacyUserId, new Date().toISOString());
legacyDb.prepare(`
  INSERT INTO topics (id, course_id, ordinal, title, source_text, status)
  VALUES ('legacy-topic', 'legacy-course', 0, 'Legacy topic', 'Source text', 'available')
`).run();
legacyDb.close();

process.env.DB_PATH = databasePath;
process.env.SESSION_SECRET = sessionSecret;
process.env.TEACHER_INVITE_CODE = 'teacher-secret';

const [{ app }, { db }] = await Promise.all([
  import('../server/index.js'),
  import('../server/db.js'),
]);
const server = app.listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}/api`;

function sessionCookie(response) {
  return response.headers.get('set-cookie')?.split(';', 1)[0] || '';
}

async function post(route, body, cookie = '') {
  return fetch(`${baseUrl}${route}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(cookie ? { Cookie: cookie } : {}),
    },
    body: JSON.stringify(body),
  });
}

test('migrates existing data and enforces authentication, roles, and teacher invite policy', async (t) => {
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    db.close();
    fs.rmSync(tempDirectory, { recursive: true, force: true });
  });

  assert.equal(db.prepare('SELECT role FROM users WHERE id = ?').get(legacyUserId).role, 'student');
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM course_enrollments WHERE user_id = ?').get(legacyUserId).count, 1);
  assert.equal(db.prepare('SELECT status FROM topic_progress WHERE user_id = ? AND topic_id = ?').get(legacyUserId, 'legacy-topic').status, 'available');
  assert.equal((await fetch(`${baseUrl}/courses`)).status, 401);

  const legacySignature = createHmac('sha256', sessionSecret).update(legacyUserId).digest('base64url');
  const legacyCookie = `sq_user=${legacyUserId}.${legacySignature}`;
  const studentResponse = await post('/auth/register', {
    email: 'student@example.test',
    password: 'student-password',
    displayName: 'Student One',
  }, legacyCookie);
  assert.equal(studentResponse.status, 201);
  const studentCookie = sessionCookie(studentResponse);
  assert.ok(studentCookie.startsWith('sq_session='));
  assert.equal((await fetch(`${baseUrl}/courses`, { headers: { Cookie: studentCookie } })).status, 200);

  const noInvite = await post('/auth/register', {
    email: 'teacher-no-code@example.test',
    password: 'teacher-password',
    displayName: 'Teacher',
    role: 'teacher',
  });
  assert.equal(noInvite.status, 403);

  const teacherResponse = await post('/auth/register', {
    email: 'teacher@example.test',
    password: 'teacher-password',
    displayName: 'Teacher One',
    role: 'teacher',
    teacherInviteCode: 'teacher-secret',
  });
  assert.equal(teacherResponse.status, 201);
  const teacherCookie = sessionCookie(teacherResponse);
  const forbiddenGroup = await post('/groups', { name: 'Student group' }, studentCookie);
  assert.equal(forbiddenGroup.status, 403);

  const groupResponse = await post('/groups', { name: 'Algorithms' }, teacherCookie);
  assert.equal(groupResponse.status, 201);
  const group = await groupResponse.json();
  const joined = await post('/groups/join', { joinCode: group.joinCode }, studentCookie);
  assert.equal(joined.status, 200);
  const studentGroup = await fetch(`${baseUrl}/groups/${group.id}`, { headers: { Cookie: studentCookie } });
  assert.equal(studentGroup.status, 200);
  const studentDetails = await studentGroup.json();
  assert.equal(studentDetails.joinCode, undefined);
  assert.equal((await fetch(`${baseUrl}/groups/${group.id}`, { headers: { Cookie: teacherCookie } })).status, 200);

  const logout = await post('/auth/logout', {}, teacherCookie);
  assert.equal(logout.status, 200);
  assert.equal((await fetch(`${baseUrl}/groups`, { headers: { Cookie: sessionCookie(logout) } })).status, 401);
});
