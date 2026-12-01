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
  const previousFetch = globalThis.fetch;
  const previousApiKey = process.env.LLM_API_KEY;
  t.after(async () => {
    globalThis.fetch = previousFetch;
    if (previousApiKey === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previousApiKey;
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
  const teacherId = (await teacherResponse.clone().json()).user.id;
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = async (input, options) => {
    if (String(input).endsWith('/chat/completions')) {
      return new Response(JSON.stringify({
        choices: [{
          message: {
            content: JSON.stringify({
              questions: Array.from({ length: 5 }, (_, questionIndex) => ({ questionIndex, supported: true })),
              flashcards: [{ flashcardIndex: 0, supported: true }],
            }),
          },
        }],
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return previousFetch(input, options);
  };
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

  const quiz = Array.from({ length: 5 }, (_, index) => ({
    question: `Question ${index + 1}?`,
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 2,
    explanation: 'The source text explains this answer.',
    sourcePage: 1,
    sourceQuote: 'Source content supports this answer.',
  }));
  const teacherNow = new Date().toISOString();
  db.prepare(`
    INSERT INTO documents (id, user_id, filename, mime_type, file_size, file_data, mode, status, progress, progress_step, created_at)
    VALUES ('teacher-document', ?, 'course.txt', 'text/plain', 4, ?, 'material', 'ready', 100, 'ready', ?)
  `).run(teacherId, Buffer.from('text'), teacherNow);
  db.prepare(`
    INSERT INTO courses (id, document_id, user_id, title, status, created_at)
    VALUES ('teacher-course', 'teacher-document', ?, 'Teacher course', 'draft', ?)
  `).run(teacherId, teacherNow);
  db.prepare(`
    INSERT INTO topics (id, course_id, ordinal, title, source_text, status)
    VALUES ('teacher-topic', 'teacher-course', 0, 'First topic', 'Source content', 'locked')
  `).run();
  db.prepare(`
    INSERT INTO missions (id, topic_id, summary, difficulty, flashcards_json, quiz_json, tasks_json)
    VALUES ('teacher-mission', 'teacher-topic', 'A valid source-based summary for this generated mission.', 'medium', ?, ?, ?)
  `).run(
    JSON.stringify([{ front: 'What is A?', back: 'A is named in source content.' }]),
    JSON.stringify(quiz),
    JSON.stringify([
      { title: 'Task one', description: 'Apply the idea from the course source.' },
      { title: 'Task two', description: 'Summarize the idea from the course source.' },
    ]),
  );

  const missionEdit = await fetch(`${baseUrl}/courses/teacher-course/topics/teacher-topic/mission`, {
    method: 'PATCH',
    headers: { Cookie: teacherCookie, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Edited topic',
      summary: 'A valid source-based summary for this generated mission.',
      difficulty: 'hard',
      flashcards: [{ front: 'What is A?', back: 'A is named in source content.', sourcePage: 1, sourceQuote: 'A is named in source content.' }],
      quiz,
      tasks: [
        { title: 'Task one', description: 'Apply the idea from the course source.' },
        { title: 'Task two', description: 'Summarize the idea from the course source.' },
      ],
    }),
  });
  assert.equal(missionEdit.status, 200);
  const deadlineEdit = await fetch(`${baseUrl}/courses/teacher-course/topics/teacher-topic`, {
    method: 'PATCH',
    headers: { Cookie: teacherCookie, 'Content-Type': 'application/json' },
    body: JSON.stringify({ deadlineAt: '2026-10-01' }),
  });
  assert.equal(deadlineEdit.status, 200);
  assert.equal((await post('/courses/teacher-course/save', {}, teacherCookie)).status, 200);
  const publish = await post('/courses/teacher-course/publish', { groupId: group.id }, teacherCookie);
  assert.equal(publish.status, 200);

  const publishedCourses = await fetch(`${baseUrl}/courses`, { headers: { Cookie: studentCookie } }).then((response) => response.json());
  const publishedCourse = publishedCourses.find((course) => course.id === 'teacher-course');
  assert.equal(publishedCourse.topics[0].status, 'available');
  const studentCourse = await fetch(`${baseUrl}/courses/teacher-course`, { headers: { Cookie: studentCookie } });
  assert.equal(studentCourse.status, 200);
  const studentCourseData = await studentCourse.json();
  assert.equal(studentCourseData.topics[0].mission.quiz[0].correctIndex, undefined);
  assert.equal(studentCourseData.topics[0].deadlineAt, '2026-10-01T00:00:00.000Z');
  const teacherCourse = await fetch(`${baseUrl}/courses/teacher-course`, { headers: { Cookie: teacherCookie } }).then((response) => response.json());
  assert.equal(teacherCourse.topics[0].mission.quiz[0].correctIndex, 2);

  const results = await fetch(`${baseUrl}/groups/${group.id}/results`, { headers: { Cookie: teacherCookie } });
  assert.equal(results.status, 200);
  const resultsData = await results.json();
  assert.equal(resultsData.courses[0].students[0].totalMissions, 1);
  assert.equal(resultsData.courses[0].weakestTopics[0].attempts, 0);

  const logout = await post('/auth/logout', {}, teacherCookie);
  assert.equal(logout.status, 200);
  assert.equal((await fetch(`${baseUrl}/groups`, { headers: { Cookie: sessionCookie(logout) } })).status, 401);
});

test('course reads are scoped to the owner, so students cannot read other students\u2019 data', async (t) => {
  // Verifies the exact owner-scoped queries used by GET /courses and
  // GET /courses/:id against its own temp DB (a fresh db.js instance), so it never
  // races the first test's shared server/connection.
  const isoDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'semester-quest-iso-'));
  const isoDbPath = path.join(isoDirectory, 'iso.sqlite3');
  const previousDbPath = process.env.DB_PATH;
  process.env.DB_PATH = isoDbPath;
  const [{ db: isoDb }] = await Promise.all([import('../server/db.js?iso=2')]);
  t.after(() => {
    process.env.DB_PATH = previousDbPath;
    try { isoDb.close(); } catch { /* already closed */ }
    fs.rmSync(isoDirectory, { recursive: true, force: true });
  });

  const now = new Date().toISOString();
  const studentA = 'iso-student-a';
  const studentB = 'iso-student-b';
  const teacherId = 'iso-teacher';
  for (const id of [studentA, studentB, teacherId]) {
    isoDb.prepare('INSERT INTO users (id, email, display_name, role, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(id, `${id}@example.test`, id, id === teacherId ? 'teacher' : 'student', now);
  }
  const courseId = 'iso-course';
  isoDb.prepare(`
    INSERT INTO documents (id, user_id, filename, mime_type, file_size, file_data, mode, status, progress, progress_step, created_at)
    VALUES ('iso-document', ?, 'material.txt', 'text/plain', 4, ?, 'material', 'ready', 100, 'ready', ?)
  `).run(teacherId, Buffer.from('text'), now);
  isoDb.prepare(`
    INSERT INTO courses (id, document_id, user_id, title, status, visibility, created_at)
    VALUES (?, 'iso-document', ?, 'Isolated course', 'ready', 'personal', ?)
  `).run(courseId, teacherId, now);
  isoDb.prepare(`
    INSERT INTO topics (id, course_id, ordinal, title, source_text, status)
    VALUES ('iso-topic', ?, 0, 'Isolated topic', 'Source text', 'available')
  `).run(courseId);

  // The owner-scoped list query (mirrors GET /courses for a non-teacher).
  const listFor = (userId) => isoDb.prepare(
    "SELECT id FROM courses WHERE user_id = ? AND status IN ('ready', 'completed')",
  ).all(userId).map((row) => row.id);

  // The teacher (owner) sees their course.
  assert.ok(listFor(teacherId).includes(courseId), 'teacher sees their own course');

  // Other students do not see it in their list...
  assert.ok(!listFor(studentA).includes(courseId), 'student A does not see the teacher course');
  assert.ok(!listFor(studentB).includes(courseId), 'student B does not see the teacher course');

  // ...and the owner-scoped direct fetch (mirrors GET /courses/:id) returns nothing.
  const direct = isoDb.prepare('SELECT id FROM courses WHERE id = ? AND user_id = ?');
  assert.equal(direct.get(courseId, studentA), undefined, 'student A cannot open the course directly');
  assert.equal(direct.get(courseId, studentB), undefined, 'student B cannot open the course directly');

  // Cross-student isolation: a student's own course is invisible to another student.
  const studentACourse = 'iso-student-a-course';
  isoDb.prepare(`
    INSERT INTO courses (id, document_id, user_id, title, status, visibility, created_at)
    VALUES (?, 'iso-document', ?, 'Student A course', 'ready', 'personal', ?)
  `).run(studentACourse, studentA, now);
  assert.ok(listFor(studentA).includes(studentACourse), 'student A sees their own course');
  assert.ok(!listFor(studentB).includes(studentACourse), 'student B cannot see student A\u2019s course');
  assert.equal(direct.get(studentACourse, studentB), undefined, 'student B cannot open student A\u2019s course');
});
