import { randomUUID } from 'node:crypto';
import express from 'express';
import multer from 'multer';
import { db } from '../db.js';
import { requireAuth } from '../auth.js';
import { extractDocumentText, getDocumentType } from '../services/extract.js';
import { splitIntoTopics, splitSyllabusIntoWeeks } from '../services/topic-splitter.js';
import { generateMission, missionSchema } from '../services/course-generator.js';
import { canAccessCourse, enrollCourse } from '../services/course-access.js';
import { MISSION_XP } from '../config/gamification.js';

const router = express.Router();
router.use(requireAuth);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
});
const concurrencyLimit = Math.max(1, Math.min(5, Number.parseInt(process.env.LLM_CONCURRENCY || '2', 10) || 2));

function getOwnedCourse(userId, courseId) {
  return db.prepare('SELECT * FROM courses WHERE id = ? AND user_id = ?').get(courseId, userId);
}

function serializeTopic(topic, includeMission = true, includeAnswers = false) {
  const result = {
    id: topic.id,
    title: topic.title,
    status: topic.viewer_status || 'locked',
    ordinal: topic.ordinal,
    weekLabel: topic.week_label,
    deadlineAt: topic.deadline_at,
    generatedFromTitle: Boolean(topic.generated_from_title),
    completedAt: topic.completed_at,
  };
  if (includeMission && topic.mission_id) {
    const quiz = JSON.parse(topic.quiz_json);
    result.mission = {
      id: topic.mission_id,
      summary: topic.summary,
      difficulty: topic.difficulty,
      xpReward: MISSION_XP[topic.difficulty],
      flashcards: JSON.parse(topic.flashcards_json),
      quiz: includeAnswers
        ? quiz
        : quiz.map(({ question, options }) => ({ question, options })),
      tasks: JSON.parse(topic.tasks_json),
    };
  }
  return result;
}

function courseTopics(courseId, userId, includeMission = true, includeAnswers = false) {
  const rows = db.prepare(`
    SELECT t.*, tp.status AS viewer_status, tp.completed_at, m.id AS mission_id, m.summary,
      m.difficulty, m.flashcards_json, m.quiz_json, m.tasks_json
    FROM topics t
    LEFT JOIN missions m ON m.topic_id = t.id
    LEFT JOIN topic_progress tp ON tp.topic_id = t.id AND tp.user_id = ?
    WHERE t.course_id = ?
    ORDER BY t.ordinal
  `).all(userId, courseId);
  return rows.map((row) => serializeTopic(row, includeMission, includeAnswers));
}

function updateDocumentProgress(documentId, status, progress, step, errorCode = null) {
  db.prepare(`
    UPDATE documents
    SET status = ?, progress = ?, progress_step = ?, error_code = ?
    WHERE id = ?
  `).run(status, progress, step, errorCode, documentId);
}

async function runWithConcurrency(items, limit, handler) {
  let nextIndex = 0;
  let failure = null;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (!failure) {
      const index = nextIndex;
      nextIndex += 1;
      if (index >= items.length) return;
      try {
        await handler(items[index], index);
      } catch (error) {
        failure = failure || error;
        return;
      }
    }
  });
  await Promise.all(workers);
  if (failure) throw failure;
}

async function processDocument(documentId, courseId, buffer, extension, mode) {
  try {
    updateDocumentProgress(documentId, 'processing', 8, 'reading');
    const extractedText = await extractDocumentText(extension, buffer);
    db.prepare('UPDATE documents SET extracted_text = ? WHERE id = ?').run(extractedText, documentId);
    updateDocumentProgress(documentId, 'processing', 22, 'splitting');
    const topics = mode === 'syllabus' ? splitSyllabusIntoWeeks(extractedText) : splitIntoTopics(extractedText);
    if (!topics.length) throw Object.assign(new Error('No topics could be extracted.'), { code: 'NO_TOPICS', status: 422 });

    const insertTopic = db.prepare(`
      INSERT INTO topics (id, course_id, ordinal, title, source_text, status, week_label, generated_from_title)
      VALUES (?, ?, ?, ?, ?, 'locked', ?, ?)
    `);
    const saveTopics = db.transaction(() => {
      topics.forEach((topic, index) => insertTopic.run(
        randomUUID(),
        courseId,
        index,
        topic.title,
        topic.sourceText,
        topic.weekLabel || null,
        Number(Boolean(topic.generatedFromTitle)),
      ));
      if (mode === 'syllabus') {
        db.prepare('UPDATE courses SET syllabus_weeks_json = ? WHERE id = ?')
          .run(JSON.stringify(topics.map((topic) => topic.weekLabel).filter(Boolean)), courseId);
      }
    });
    saveTopics();
    updateDocumentProgress(documentId, 'processing', 28, 'generating');

    const topicRows = db.prepare('SELECT * FROM topics WHERE course_id = ? ORDER BY ordinal').all(courseId);
    let completed = 0;
    await runWithConcurrency(topicRows, concurrencyLimit, async (topic) => {
      const mission = await generateMission(topic.source_text, topic.title, {
        generatedFromTitle: mode === 'syllabus' && Boolean(topic.generated_from_title),
      });
      db.prepare('UPDATE topics SET title = ? WHERE id = ?').run(mission.title, topic.id);
      db.prepare(`
        INSERT INTO missions (id, topic_id, summary, difficulty, flashcards_json, quiz_json, tasks_json)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        randomUUID(),
        topic.id,
        mission.summary,
        mission.difficulty,
        JSON.stringify(mission.flashcards),
        JSON.stringify(mission.quiz),
        JSON.stringify(mission.tasks),
      );
      completed += 1;
      updateDocumentProgress(documentId, 'processing', 28 + Math.floor((completed / topicRows.length) * 67), 'generating');
    });
    updateDocumentProgress(documentId, 'ready', 100, 'ready');
  } catch (error) {
    console.error('Document processing failed.', error);
    updateDocumentProgress(documentId, 'failed', 100, 'failed', error.code || 'PROCESSING_FAILED');
  }
}

router.post('/documents/upload', upload.single('file'), (req, res, next) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'FILE_REQUIRED' });
    const extension = getDocumentType(file.originalname, file.buffer);
    const mode = req.body?.mode || (req.user.role === 'teacher' ? 'material' : 'syllabus');
    if ((req.user.role === 'teacher' && mode !== 'material') || (req.user.role === 'student' && mode !== 'syllabus')) {
      return res.status(403).json({ error: 'UPLOAD_MODE_FORBIDDEN' });
    }
    if (mode === 'syllabus' && !['pdf', 'docx'].includes(extension)) {
      return res.status(400).json({ error: 'UNSUPPORTED_SYLLABUS_TYPE' });
    }
    const documentId = randomUUID();
    const courseId = randomUUID();
    const title = file.originalname.replace(/\.[^.]+$/, '').slice(0, 120) || 'New course';
    const now = new Date().toISOString();
    const insert = db.transaction(() => {
      db.prepare(`
        INSERT INTO documents (id, user_id, filename, mime_type, file_size, file_data, mode, status, progress, progress_step, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'processing', 2, 'reading', ?)
      `).run(documentId, req.userId, file.originalname, file.mimetype, file.size, file.buffer, mode, now);
      db.prepare(`
        INSERT INTO courses (id, document_id, user_id, title, status, created_at)
        VALUES (?, ?, ?, ?, 'draft', ?)
      `).run(courseId, documentId, req.userId, title, now);
    });
    insert();
    void processDocument(documentId, courseId, file.buffer, extension, mode);
    return res.status(202).json({ documentId, courseId });
  } catch (error) {
    return next(error);
  }
});

router.get('/documents/:documentId', (req, res) => {
  const document = db.prepare('SELECT id, status, progress, progress_step, error_code, mode FROM documents WHERE id = ? AND user_id = ?').get(req.params.documentId, req.userId);
  if (!document) return res.status(404).json({ error: 'DOCUMENT_NOT_FOUND' });
  const course = db.prepare('SELECT id, title FROM courses WHERE document_id = ? AND user_id = ?').get(document.id, req.userId);
  return res.json({ ...document, course: course ? { ...course, topics: courseTopics(course.id, req.userId, true, req.user.role === 'teacher') } : null });
});

router.get('/courses', (req, res) => {
  const courses = req.user.role === 'teacher'
    ? db.prepare(`
      SELECT c.id, c.title, c.status, c.created_at, c.visibility, c.group_id, c.published_at, d.mode
      FROM courses c JOIN documents d ON d.id = c.document_id
      WHERE c.user_id = ? ORDER BY c.created_at DESC
    `).all(req.userId)
    : db.prepare(`
      SELECT DISTINCT c.id, c.title, c.status, c.created_at, c.visibility, c.group_id, c.published_at, d.mode
      FROM courses c
      JOIN documents d ON d.id = c.document_id
      JOIN course_enrollments e ON e.course_id = c.id AND e.user_id = ?
      WHERE c.status IN ('ready', 'completed')
        AND ((c.visibility = 'personal' AND c.user_id = ?) OR (c.visibility = 'group' AND c.published_at IS NOT NULL))
      ORDER BY c.created_at DESC
    `).all(req.userId, req.userId);
  return res.json(courses.map((course) => ({
    ...course,
    topics: courseTopics(course.id, req.userId, false),
  })));
});

router.get('/courses/:courseId', (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId)
    || (canAccessCourse(req.userId, req.params.courseId)
      ? db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId)
      : null);
  if (!course) return res.status(404).json({ error: 'COURSE_NOT_FOUND' });
  const isTeacherOwner = req.user.role === 'teacher' && course.user_id === req.userId;
  const document = db.prepare('SELECT mode FROM documents WHERE id = ?').get(course.document_id);
  const topics = courseTopics(course.id, req.userId, true, isTeacherOwner);
  const completed = topics.length > 0 && topics.every((topic) => topic.status === 'completed');
  return res.json({
    id: course.id,
    title: course.title,
    status: course.status,
    created_at: course.created_at,
    mode: document?.mode || 'material',
    visibility: course.visibility,
    groupId: course.group_id,
    publishedAt: course.published_at,
    completed,
    topics,
  });
});

router.patch('/courses/:courseId', express.json(), (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  const editable = course && (course.status === 'draft'
    || (req.user.role === 'teacher' && course.visibility === 'personal' && !course.published_at));
  if (!editable) return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
  if (title.length < 2) return res.status(400).json({ error: 'INVALID_COURSE_TITLE' });
  db.prepare('UPDATE courses SET title = ? WHERE id = ?').run(title, course.id);
  return res.json({ id: course.id, title });
});

router.patch('/courses/:courseId/topics/:topicId', express.json(), (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  const editable = course && (course.status === 'draft'
    || (req.user.role === 'teacher' && course.visibility === 'personal' && !course.published_at));
  if (!editable) return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const topic = db.prepare('SELECT title, deadline_at FROM topics WHERE id = ? AND course_id = ?')
    .get(req.params.topicId, course.id);
  if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  const hasTitle = Object.hasOwn(req.body || {}, 'title');
  const hasDeadline = Object.hasOwn(req.body || {}, 'deadlineAt');
  const title = hasTitle && typeof req.body.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
  const deadlineValue = req.body?.deadlineAt;
  const deadlineAt = !hasDeadline ? topic.deadline_at
    : deadlineValue === null || deadlineValue === '' ? null
      : typeof deadlineValue === 'string' && !Number.isNaN(Date.parse(deadlineValue))
        ? new Date(deadlineValue).toISOString()
        : undefined;
  if ((!hasTitle && !hasDeadline) || (hasTitle && title.length < 2) || deadlineAt === undefined) {
    return res.status(400).json({ error: hasTitle && title.length < 2 ? 'INVALID_TOPIC_TITLE' : 'INVALID_TOPIC' });
  }
  db.prepare('UPDATE topics SET title = ?, deadline_at = ? WHERE id = ? AND course_id = ?')
    .run(hasTitle ? title : topic.title, deadlineAt, req.params.topicId, course.id);
  return res.json({ id: req.params.topicId, title: hasTitle ? title : topic.title, deadlineAt });
});

router.delete('/courses/:courseId/topics/:topicId', (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  const editable = course && (course.status === 'draft'
    || (req.user.role === 'teacher' && course.visibility === 'personal' && !course.published_at));
  if (!editable) return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const count = db.prepare('SELECT COUNT(*) AS count FROM topics WHERE course_id = ?').get(course.id).count;
  if (count <= 1) return res.status(400).json({ error: 'COURSE_NEEDS_TOPIC' });
  const topic = db.prepare('SELECT ordinal FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id);
  if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  const removed = db.prepare('DELETE FROM topics WHERE id = ? AND course_id = ?').run(req.params.topicId, course.id);
  if (!removed.changes) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  db.prepare('UPDATE topics SET ordinal = ordinal - 1 WHERE course_id = ? AND ordinal > ?').run(course.id, topic.ordinal);
  return res.json({ topics: courseTopics(course.id, req.userId, false) });
});

router.post('/courses/:courseId/topics/:topicId/regenerate', async (req, res, next) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  const editable = course && (course.status === 'draft'
    || (req.user.role === 'teacher' && course.visibility === 'personal' && !course.published_at));
  if (!editable) return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const topic = db.prepare('SELECT * FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id);
  if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  try {
    const mode = db.prepare('SELECT mode FROM documents WHERE id = ?').get(course.document_id)?.mode;
    const mission = await generateMission(topic.source_text, topic.title, {
      generatedFromTitle: mode === 'syllabus' && Boolean(topic.generated_from_title),
    });
    db.prepare('UPDATE topics SET title = ? WHERE id = ?').run(mission.title, topic.id);
    db.prepare(`
      INSERT INTO missions (id, topic_id, summary, difficulty, flashcards_json, quiz_json, tasks_json)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(topic_id) DO UPDATE SET summary = excluded.summary, difficulty = excluded.difficulty,
      flashcards_json = excluded.flashcards_json, quiz_json = excluded.quiz_json, tasks_json = excluded.tasks_json
    `).run(randomUUID(), topic.id, mission.summary, mission.difficulty, JSON.stringify(mission.flashcards), JSON.stringify(mission.quiz), JSON.stringify(mission.tasks));
    return res.json({ topic: courseTopics(course.id, req.userId, true, req.user.role === 'teacher').find((item) => item.id === topic.id) });
  } catch (error) {
    return next(error);
  }
});

router.post('/courses/:courseId/save', (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.status !== 'draft') return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const topics = db.prepare('SELECT t.id, m.id AS mission_id FROM topics t LEFT JOIN missions m ON m.topic_id = t.id WHERE t.course_id = ? ORDER BY t.ordinal').all(course.id);
  if (!topics.length || topics.some((topic) => !topic.mission_id)) return res.status(409).json({ error: 'COURSE_NOT_READY' });
  const save = db.transaction(() => {
    db.prepare('UPDATE courses SET status = ? WHERE id = ?').run('ready', course.id);
    if (req.user.role === 'student') enrollCourse(req.userId, course.id);
  });
  save();
  const achievement = req.user.role === 'student' && db.prepare(`
    INSERT OR IGNORE INTO achievements (user_id, achievement_key, unlocked_at)
    VALUES (?, 'first_upload', ?)
  `).run(req.userId, new Date().toISOString());
  return res.json({ id: course.id, title: course.title, status: 'ready', achievements: achievement?.changes ? ['first_upload'] : [] });
});

router.post('/courses/:courseId/publish', (req, res) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'FORBIDDEN' });
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.status !== 'ready' || course.published_at) return res.status(404).json({ error: 'COURSE_NOT_PUBLISHABLE' });
  const groupId = typeof req.body?.groupId === 'string' ? req.body.groupId : '';
  const group = db.prepare('SELECT id FROM groups WHERE id = ? AND teacher_id = ?').get(groupId, req.userId);
  if (!group) return res.status(404).json({ error: 'GROUP_NOT_FOUND' });
  const members = db.prepare('SELECT user_id FROM group_members WHERE group_id = ?').all(groupId);
  const publishedAt = new Date().toISOString();
  const publish = db.transaction(() => {
    db.prepare(`
      UPDATE courses SET visibility = 'group', group_id = ?, published_at = ?
      WHERE id = ? AND user_id = ?
    `).run(groupId, publishedAt, course.id, req.userId);
    for (const member of members) enrollCourse(member.user_id, course.id);
  });
  publish();
  return res.json({ id: course.id, groupId, publishedAt, status: 'ready' });
});

const editableMissionSchema = missionSchema;
router.patch('/courses/:courseId/topics/:topicId/mission', (req, res) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'FORBIDDEN' });
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.published_at) return res.status(404).json({ error: 'COURSE_NOT_EDITABLE' });
  const parsed = editableMissionSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_MISSION' });
  const mission = db.prepare('SELECT id FROM missions WHERE topic_id = ?').get(req.params.topicId);
  if (!mission || !db.prepare('SELECT 1 FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id)) {
    return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  }
  db.prepare(`
    UPDATE missions SET summary = ?, difficulty = ?, flashcards_json = ?, quiz_json = ?, tasks_json = ?
    WHERE topic_id = ?
  `).run(
    parsed.data.summary,
    parsed.data.difficulty,
    JSON.stringify(parsed.data.flashcards),
    JSON.stringify(parsed.data.quiz),
    JSON.stringify(parsed.data.tasks),
    req.params.topicId,
  );
  db.prepare('UPDATE topics SET title = ? WHERE id = ? AND course_id = ?')
    .run(parsed.data.title, req.params.topicId, course.id);
  return res.json({ topic: courseTopics(course.id, req.userId, true, true).find((topic) => topic.id === req.params.topicId) });
});

router.delete('/documents/:documentId', (req, res) => {
  const document = db.prepare('SELECT id FROM documents WHERE id = ? AND user_id = ?').get(req.params.documentId, req.userId);
  if (!document) return res.status(404).json({ error: 'DOCUMENT_NOT_FOUND' });
  db.prepare('DELETE FROM documents WHERE id = ? AND user_id = ?').run(document.id, req.userId);
  return res.json({ ok: true });
});

router.delete('/courses/:courseId', (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course) return res.status(404).json({ error: 'COURSE_NOT_FOUND' });
  db.prepare('DELETE FROM documents WHERE id = ? AND user_id = ?').run(course.document_id, req.userId);
  return res.json({ ok: true });
});

export default router;
