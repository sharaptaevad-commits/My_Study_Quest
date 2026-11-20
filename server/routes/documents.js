import { randomUUID } from 'node:crypto';
import express from 'express';
import multer from 'multer';
import { db } from '../db.js';
import { requireAuth } from '../auth.js';
import { extractDocumentText, getDocumentType } from '../services/extract.js';
import { splitIntoTopics } from '../services/topic-splitter.js';
import { generateMission } from '../services/course-generator.js';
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

function serializeTopic(topic, includeMission = true) {
  const result = { id: topic.id, title: topic.title, status: topic.status, ordinal: topic.ordinal };
  if (includeMission && topic.mission_id) {
    result.mission = {
      id: topic.mission_id,
      summary: topic.summary,
      difficulty: topic.difficulty,
      xpReward: MISSION_XP[topic.difficulty],
      flashcards: JSON.parse(topic.flashcards_json),
      quiz: JSON.parse(topic.quiz_json).map(({ question, options }) => ({ question, options })),
      tasks: JSON.parse(topic.tasks_json),
    };
  }
  return result;
}

function courseTopics(courseId, includeMission = true) {
  const rows = db.prepare(`
    SELECT t.*, m.id AS mission_id, m.summary, m.difficulty, m.flashcards_json, m.quiz_json, m.tasks_json
    FROM topics t
    LEFT JOIN missions m ON m.topic_id = t.id
    WHERE t.course_id = ?
    ORDER BY t.ordinal
  `).all(courseId);
  return rows.map((row) => serializeTopic(row, includeMission));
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

async function processDocument(documentId, courseId, buffer, extension) {
  try {
    updateDocumentProgress(documentId, 'processing', 8, 'reading');
    const extractedText = await extractDocumentText(extension, buffer);
    db.prepare('UPDATE documents SET extracted_text = ? WHERE id = ?').run(extractedText, documentId);
    updateDocumentProgress(documentId, 'processing', 22, 'splitting');
    const topics = splitIntoTopics(extractedText);
    if (!topics.length) throw Object.assign(new Error('No topics could be extracted.'), { code: 'NO_TOPICS', status: 422 });

    const insertTopic = db.prepare(`
      INSERT INTO topics (id, course_id, ordinal, title, source_text, status)
      VALUES (?, ?, ?, ?, ?, 'locked')
    `);
    const saveTopics = db.transaction(() => {
      topics.forEach((topic, index) => insertTopic.run(randomUUID(), courseId, index, topic.title, topic.sourceText));
    });
    saveTopics();
    updateDocumentProgress(documentId, 'processing', 28, 'generating');

    const topicRows = db.prepare('SELECT * FROM topics WHERE course_id = ? ORDER BY ordinal').all(courseId);
    let completed = 0;
    await runWithConcurrency(topicRows, concurrencyLimit, async (topic) => {
      const mission = await generateMission(topic.source_text, topic.title);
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
    const documentId = randomUUID();
    const courseId = randomUUID();
    const title = file.originalname.replace(/\.[^.]+$/, '').slice(0, 120) || 'New course';
    const now = new Date().toISOString();
    const insert = db.transaction(() => {
      db.prepare(`
        INSERT INTO documents (id, user_id, filename, mime_type, file_size, file_data, status, progress, progress_step, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'processing', 2, 'reading', ?)
      `).run(documentId, req.userId, file.originalname, file.mimetype, file.size, file.buffer, now);
      db.prepare(`
        INSERT INTO courses (id, document_id, user_id, title, status, created_at)
        VALUES (?, ?, ?, ?, 'draft', ?)
      `).run(courseId, documentId, req.userId, title, now);
    });
    insert();
    void processDocument(documentId, courseId, file.buffer, extension);
    return res.status(202).json({ documentId, courseId });
  } catch (error) {
    return next(error);
  }
});

router.get('/documents/:documentId', (req, res) => {
  const document = db.prepare('SELECT id, status, progress, progress_step, error_code FROM documents WHERE id = ? AND user_id = ?').get(req.params.documentId, req.userId);
  if (!document) return res.status(404).json({ error: 'DOCUMENT_NOT_FOUND' });
  const course = db.prepare('SELECT id, title FROM courses WHERE document_id = ? AND user_id = ?').get(document.id, req.userId);
  return res.json({ ...document, course: course ? { ...course, topics: courseTopics(course.id, false) } : null });
});

router.get('/courses', (req, res) => {
  const courses = db.prepare('SELECT id, title, status, created_at FROM courses WHERE user_id = ? AND status IN (\'ready\', \'completed\') ORDER BY created_at DESC').all(req.userId);
  return res.json(courses.map((course) => ({ ...course, topics: courseTopics(course.id, false) })));
});

router.get('/courses/:courseId', (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course) return res.status(404).json({ error: 'COURSE_NOT_FOUND' });
  return res.json({
    id: course.id,
    title: course.title,
    status: course.status,
    created_at: course.created_at,
    topics: courseTopics(course.id),
  });
});

router.patch('/courses/:courseId', express.json(), (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.status !== 'draft') return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
  if (title.length < 2) return res.status(400).json({ error: 'INVALID_COURSE_TITLE' });
  db.prepare('UPDATE courses SET title = ? WHERE id = ?').run(title, course.id);
  return res.json({ id: course.id, title });
});

router.patch('/courses/:courseId/topics/:topicId', express.json(), (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.status !== 'draft') return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
  if (title.length < 2) return res.status(400).json({ error: 'INVALID_TOPIC_TITLE' });
  const updated = db.prepare('UPDATE topics SET title = ? WHERE id = ? AND course_id = ?').run(title, req.params.topicId, course.id);
  if (!updated.changes) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  return res.json({ id: req.params.topicId, title });
});

router.delete('/courses/:courseId/topics/:topicId', (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.status !== 'draft') return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const count = db.prepare('SELECT COUNT(*) AS count FROM topics WHERE course_id = ?').get(course.id).count;
  if (count <= 1) return res.status(400).json({ error: 'COURSE_NEEDS_TOPIC' });
  const topic = db.prepare('SELECT ordinal FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id);
  if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  const removed = db.prepare('DELETE FROM topics WHERE id = ? AND course_id = ?').run(req.params.topicId, course.id);
  if (!removed.changes) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  db.prepare('UPDATE topics SET ordinal = ordinal - 1 WHERE course_id = ? AND ordinal > ?').run(course.id, topic.ordinal);
  return res.json({ topics: courseTopics(course.id, false) });
});

router.post('/courses/:courseId/topics/:topicId/regenerate', async (req, res, next) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.status !== 'draft') return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const topic = db.prepare('SELECT * FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id);
  if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  try {
    const mission = await generateMission(topic.source_text, topic.title);
    db.prepare('UPDATE topics SET title = ? WHERE id = ?').run(mission.title, topic.id);
    db.prepare(`
      INSERT INTO missions (id, topic_id, summary, difficulty, flashcards_json, quiz_json, tasks_json)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(topic_id) DO UPDATE SET summary = excluded.summary, difficulty = excluded.difficulty,
      flashcards_json = excluded.flashcards_json, quiz_json = excluded.quiz_json, tasks_json = excluded.tasks_json
    `).run(randomUUID(), topic.id, mission.summary, mission.difficulty, JSON.stringify(mission.flashcards), JSON.stringify(mission.quiz), JSON.stringify(mission.tasks));
    return res.json({ topic: courseTopics(course.id).find((item) => item.id === topic.id) });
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
    db.prepare('UPDATE topics SET status = ? WHERE course_id = ?').run('locked', course.id);
    db.prepare('UPDATE topics SET status = ? WHERE id = ?').run('available', topics[0].id);
  });
  save();
  const achievement = db.prepare(`
    INSERT OR IGNORE INTO achievements (user_id, achievement_key, unlocked_at)
    VALUES (?, 'first_upload', ?)
  `).run(req.userId, new Date().toISOString());
  return res.json({ id: course.id, title: course.title, status: 'ready', achievements: achievement.changes ? ['first_upload'] : [] });
});

export default router;
