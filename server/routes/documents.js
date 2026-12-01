import { randomUUID } from 'node:crypto';
import express from 'express';
import multer from 'multer';
import { z } from 'zod';
import { db } from '../db.js';
import { requireAuth } from '../auth.js';
import { extractDocumentPages, pagesToText, getDocumentType } from '../services/extract.js';
import { splitIntoTopics, splitSyllabusIntoWeeks } from '../services/topic-splitter.js';
import { generateMission, missionSchema } from '../services/course-generator.js';
import { analyzeOutline, buildTopicSource, parseOutlineJson } from '../services/outline-generator.js';
import { verifyMission } from '../services/mission-verifier.js';
import { canAccessCourse, enrollCourse, teacherGroupsFor } from '../services/course-access.js';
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
    difficulty: topic.difficulty || 'medium',
    keyConcepts: topic.key_concepts_json ? JSON.parse(topic.key_concepts_json) : [],
    definitions: topic.definitions_json ? JSON.parse(topic.definitions_json) : [],
    sourcePages: topic.source_pages_json ? JSON.parse(topic.source_pages_json) : [],
    sourcePage: topic.source_page || null,
    sourceQuote: topic.source_quote || null,
    flagged: Boolean(topic.flagged),
  };
  if (includeMission && topic.mission_id) {
    const quiz = JSON.parse(topic.quiz_json);
    result.mission = {
      id: topic.mission_id,
      summary: topic.summary,
      difficulty: topic.difficulty,
      xpReward: MISSION_XP[topic.difficulty] || 0,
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

// Stage 1 (Analyze). Teacher material path: read the document page by page, keep
// the pages, and ask the LLM to produce a structured outline. The document then
// waits in 'awaiting_confirmation' for the teacher to review/edit the outline.
async function processTeacherDocument(documentId, courseId, buffer, extension) {
  try {
    updateDocumentProgress(documentId, 'processing', 5, 'reading');
    const pages = await extractDocumentPages(extension, buffer);
    const extractedText = pages.map((page) => page.text).join('\n\n');
    db.prepare('UPDATE documents SET extracted_text = ?, pages_json = ? WHERE id = ?')
      .run(extractedText, JSON.stringify(pages), documentId);
    updateDocumentProgress(documentId, 'processing', 25, 'analyzing');
    const outline = await analyzeOutline(pages, { chunkChars: process.env.LLM_CHUNK_CHARS });
    // Store the analyzed outline; do NOT create topics yet. The teacher confirms
    // (and may edit) the outline before Stage 2 generates missions.
    db.prepare('UPDATE documents SET outline_json = ? WHERE id = ?').run(JSON.stringify(outline), documentId);
    db.prepare('UPDATE courses SET title = ?, language = ? WHERE id = ?').run(outline.title, outline.language, courseId);
    updateDocumentProgress(documentId, 'processing', 50, 'awaiting_confirmation');
  } catch (error) {
    console.error('Document analysis failed.', error);
    updateDocumentProgress(documentId, 'failed', 100, 'failed', error.code || 'PROCESSING_FAILED');
  }
}

// Stage 2 (Generate). Runs after the teacher confirms the outline. Creates topics
// from the (possibly edited) outline, then in parallel with a concurrency limit
// generates a mission per topic and runs a verification pass.
async function generateCourseMissions(documentId, courseId) {
  try {
    const document = db.prepare('SELECT outline_json, pages_json FROM documents WHERE id = ?').get(documentId);
    const outline = JSON.parse(document.outline_json);
    const pages = JSON.parse(document.pages_json || '[]');
    updateDocumentProgress(documentId, 'processing', 55, 'generating');
    const saveTopics = db.transaction(() => {
      db.prepare('DELETE FROM topics WHERE course_id = ?').run(courseId);
      const insertTopic = db.prepare(`
        INSERT INTO topics (id, course_id, ordinal, title, source_text, status, key_concepts_json, definitions_json, source_pages_json, difficulty)
        VALUES (?, ?, ?, ?, ?, 'locked', ?, ?, ?, ?)
      `);
      outline.topics.forEach((topic, index) => {
        insertTopic.run(
          randomUUID(),
          courseId,
          index,
          topic.title,
          buildTopicSource(pages, topic.sourcePages),
          JSON.stringify(topic.keyConcepts || []),
          JSON.stringify(topic.definitions || []),
          JSON.stringify(topic.sourcePages || []),
          topic.difficulty || 'medium',
        );
      });
    });
    saveTopics();
    const topicRows = db.prepare('SELECT * FROM topics WHERE course_id = ? ORDER BY ordinal').all(courseId);
    let generatedCount = 0;
    let verifiedCount = 0;
    await runWithConcurrency(topicRows, concurrencyLimit, async (topic) => {
      const sourcePages = JSON.parse(topic.source_pages_json || '[]');
      const mission = await generateMission({
        title: topic.title,
        summary: '',
        difficulty: topic.difficulty,
        sourceText: topic.source_text,
        keyConcepts: JSON.parse(topic.key_concepts_json || '[]'),
        definitions: JSON.parse(topic.definitions_json || '[]'),
        sourcePages,
      });
      generatedCount += 1;
      updateDocumentProgress(documentId, 'processing', 55 + Math.floor((generatedCount / topicRows.length) * 20), 'generating');
      const verification = await verifyMission({
        title: topic.title,
        sourceText: topic.source_text,
        quiz: mission.quiz,
        flashcards: mission.flashcards,
      }, { model: process.env.LLM_MODEL });
      verifiedCount += 1;
      updateDocumentProgress(documentId, 'processing', 75 + Math.floor((verifiedCount / topicRows.length) * 20), 'verifying');
      db.prepare('DELETE FROM missions WHERE topic_id = ?').run(topic.id);
      db.prepare(`
        INSERT INTO missions (id, topic_id, summary, difficulty, flashcards_json, quiz_json, tasks_json)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        randomUUID(),
        topic.id,
        mission.summary,
        mission.difficulty,
        JSON.stringify(verification.flashcards),
        JSON.stringify(verification.quiz),
        JSON.stringify(mission.tasks),
      );
      db.prepare('UPDATE topics SET flagged = ? WHERE id = ?')
        .run(verification.flagged.questionIndexes.length || verification.flagged.flashcardIndexes.length || verification.error ? 1 : 0, topic.id);
    });
    updateDocumentProgress(documentId, 'ready', 100, 'ready');
    db.prepare('UPDATE courses SET status = ? WHERE id = ?').run('ready', courseId);
  } catch (error) {
    console.error('Course generation failed.', error);
    updateDocumentProgress(documentId, 'failed', 100, 'failed', error.code || 'PROCESSING_FAILED');
  }
}

// Student path (unchanged behavior): read, split, generate, ready.
async function processDocument(documentId, courseId, buffer, extension, mode) {
  try {
    updateDocumentProgress(documentId, 'processing', 8, 'reading');
    const pages = await extractDocumentPages(extension, buffer);
    const extractedText = pagesToText(pages);
    db.prepare('UPDATE documents SET extracted_text = ?, pages_json = ? WHERE id = ?')
      .run(extractedText, JSON.stringify(pages), documentId);
    updateDocumentProgress(documentId, 'processing', 22, 'splitting');
    const topics = mode === 'syllabus' ? splitSyllabusIntoWeeks(extractedText) : splitIntoTopics(extractedText);
    if (!topics.length) throw Object.assign(new Error('No topics could be extracted.'), { code: 'NO_TOPICS', status: 422 });

    const insertTopic = db.prepare(`
      INSERT INTO topics (id, course_id, ordinal, title, source_text, status, week_label, generated_from_title, source_pages_json)
      VALUES (?, ?, ?, ?, ?, 'locked', ?, ?, ?)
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
        JSON.stringify(pages.map((page) => page.number)),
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
      const mission = await generateMission({
        title: topic.title,
        summary: '',
        difficulty: topic.difficulty || 'medium',
        sourceText: topic.source_text,
        keyConcepts: [],
        definitions: [],
        sourcePages: JSON.parse(topic.source_pages_json || '[]'),
      }, { generatedFromTitle: mode === 'syllabus' && Boolean(topic.generated_from_title) });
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
    if (req.user.role === 'teacher' && mode === 'material') {
      void processTeacherDocument(documentId, courseId, file.buffer, extension);
    } else {
      void processDocument(documentId, courseId, file.buffer, extension, mode);
    }
    return res.status(202).json({ documentId, courseId });
  } catch (error) {
    return next(error);
  }
});

router.get('/documents/:documentId', (req, res) => {
  const document = db.prepare('SELECT id, status, progress, progress_step, error_code, mode, outline_json FROM documents WHERE id = ? AND user_id = ?').get(req.params.documentId, req.userId);
  if (!document) return res.status(404).json({ error: 'DOCUMENT_NOT_FOUND' });
  const course = db.prepare('SELECT id, title FROM courses WHERE document_id = ? AND user_id = ?').get(document.id, req.userId);
  const outline = isAwaitingConfirmation(document) ? JSON.parse(document.outline_json) : null;
  return res.json({ ...document, outline, course: course ? { ...course, topics: courseTopics(course.id, req.userId, true, req.user.role === 'teacher') } : null });
});

// Outline editing (rename / delete / merge / split / reorder / difficulty) before
// the teacher confirms. Applies to the stored outline and returns the updated one.
function isAwaitingConfirmation(document) {
  return document && document.progress_step === 'awaiting_confirmation' && Boolean(document.outline_json);
}

router.patch('/documents/:documentId/outline', express.json(), (req, res) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'FORBIDDEN' });
  const document = db.prepare('SELECT id, status, outline_json, progress_step FROM documents WHERE id = ? AND user_id = ?').get(req.params.documentId, req.userId);
  if (!document) return res.status(404).json({ error: 'DOCUMENT_NOT_FOUND' });
  if (!isAwaitingConfirmation(document)) return res.status(409).json({ error: 'OUTLINE_NOT_READY' });
  const operations = Array.isArray(req.body?.operations) ? req.body.operations : [];
  if (!operations.length) return res.status(400).json({ error: 'NO_OPERATIONS' });
  const outline = JSON.parse(document.outline_json);
  const apply = (op) => {
    const idx = (id) => outline.topics.findIndex((topic) => topic.id === id);
    switch (op.op) {
      case 'rename': {
        const i = idx(op.id); if (i < 0) return;
        const title = String(op.title || '').trim().slice(0, 140);
        if (title.length < 2) return;
        outline.topics[i].title = title;
        break;
      }
      case 'difficulty': {
        const i = idx(op.id); if (i < 0) return;
        if (['easy', 'medium', 'hard'].includes(op.difficulty)) outline.topics[i].difficulty = op.difficulty;
        break;
      }
      case 'delete': {
        const i = idx(op.id);
        if (i < 0 || outline.topics.length <= 1) return;
        outline.topics.splice(i, 1);
        break;
      }
      case 'move': {
        const from = idx(op.id); const to = Number.parseInt(op.to, 10);
        if (from < 0 || Number.isNaN(to) || to < 0 || to >= outline.topics.length) return;
        const [moved] = outline.topics.splice(from, 1);
        outline.topics.splice(to, 0, moved);
        break;
      }
      case 'merge': {
        const first = idx(op.a); const second = idx(op.b);
        if (first < 0 || second < 0) return;
        const [removed] = outline.topics.splice(second, 1);
        const target = outline.topics[first];
        target.title = String(op.title || target.title).trim().slice(0, 140) || target.title;
        target.summary = [target.summary, removed.summary].filter(Boolean).join(' ').slice(0, 800);
        target.keyConcepts = [...new Set([...(target.keyConcepts || []), ...(removed.keyConcepts || [])])].slice(0, 12);
        target.definitions = [...new Set([...(target.definitions || []), ...(removed.definitions || [])])].slice(0, 12);
        target.sourcePages = [...new Set([...(target.sourcePages || []), ...(removed.sourcePages || [])])].sort((a, b) => a - b).slice(0, 50);
        break;
      }
      case 'split': {
        const i = idx(op.id); if (i < 0) return;
        const parts = Array.isArray(op.parts) ? op.parts : [];
        if (parts.length < 2) return;
        const original = outline.topics[i];
        const newTopics = parts.slice(0, 6).map((part, partIndex) => ({
          id: `${original.id}-${partIndex + 1}`.slice(0, 80),
          title: String(part.title || '').trim().slice(0, 140) || `Part ${partIndex + 1}`,
          summary: String(part.summary || '').trim().slice(0, 800) || original.summary,
          keyConcepts: (part.keyConcepts || original.keyConcepts || []).slice(0, 12),
          definitions: (part.definitions || original.definitions || []).slice(0, 12),
          difficulty: ['easy', 'medium', 'hard'].includes(part.difficulty) ? part.difficulty : original.difficulty,
          sourcePages: (part.sourcePages || original.sourcePages || []).slice(0, 50),
        }));
        outline.topics.splice(i, 1, ...newTopics);
        break;
      }
      default:
        break;
    }
  };
  operations.forEach(apply);
  const parsed = parseOutlineJson(outline);
  db.prepare('UPDATE documents SET outline_json = ? WHERE id = ?').run(JSON.stringify(parsed), document.id);
  return res.json({ outline: parsed });
});

// Confirm the (edited) outline -> kick off Stage 2 generation + verification.
router.post('/courses/:courseId/confirm', (req, res) => {
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || req.user.role !== 'teacher') return res.status(404).json({ error: 'COURSE_NOT_FOUND' });
  const document = db.prepare('SELECT id, status, progress_step, outline_json FROM documents WHERE id = ? AND user_id = ?').get(course.document_id, req.userId);
  if (!document || !isAwaitingConfirmation(document)) return res.status(409).json({ error: 'OUTLINE_NOT_READY' });
  db.prepare('UPDATE documents SET status = ?, progress = 52, progress_step = ?, error_code = NULL WHERE id = ?')
    .run('processing', 'generating', document.id);
  void generateCourseMissions(document.id, course.id);
  return res.status(202).json({ ok: true, documentId: document.id });
});

// A teacher's own groups (for the publish step).
router.get('/courses/:courseId/groups', (req, res) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'FORBIDDEN' });
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course) return res.status(404).json({ error: 'COURSE_NOT_FOUND' });
  return res.json(teacherGroupsFor(req.userId));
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
    const mission = await generateMission({
      title: topic.title,
      summary: '',
      difficulty: topic.difficulty || 'medium',
      sourceText: topic.source_text,
      keyConcepts: topic.key_concepts_json ? JSON.parse(topic.key_concepts_json) : [],
      definitions: topic.definitions_json ? JSON.parse(topic.definitions_json) : [],
      sourcePages: topic.source_pages_json ? JSON.parse(topic.source_pages_json) : [1],
    }, { generatedFromTitle: mode === 'syllabus' && Boolean(topic.generated_from_title) });
    const verification = await verifyMission({
      title: topic.title,
      sourceText: topic.source_text,
      quiz: mission.quiz,
      flashcards: mission.flashcards,
    }, { model: process.env.LLM_MODEL });
    db.prepare('UPDATE topics SET title = ? WHERE id = ?').run(mission.title, topic.id);
    db.prepare(`
      INSERT INTO missions (id, topic_id, summary, difficulty, flashcards_json, quiz_json, tasks_json)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(topic_id) DO UPDATE SET summary = excluded.summary, difficulty = excluded.difficulty,
      flashcards_json = excluded.flashcards_json, quiz_json = excluded.quiz_json, tasks_json = excluded.tasks_json
    `).run(randomUUID(), topic.id, mission.summary, mission.difficulty, JSON.stringify(mission.flashcards), JSON.stringify(mission.quiz), JSON.stringify(mission.tasks));
    db.prepare('UPDATE topics SET flagged = ? WHERE id = ?')
      .run(verification.flagged.questionIndexes.length || verification.flagged.flashcardIndexes.length || verification.error ? 1 : 0, topic.id);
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
  const topicReview = db.prepare(`
    SELECT t.flagged, m.quiz_json
    FROM topics t LEFT JOIN missions m ON m.topic_id = t.id
    WHERE t.course_id = ?
  `).all(course.id);
  if (!topicReview.length || topicReview.some((topic) => (
    topic.flagged || !topic.quiz_json || !JSON.parse(topic.quiz_json).length
  ))) return res.status(409).json({ error: 'COURSE_NEEDS_REVIEW' });
  const groupId = typeof req.body?.groupId === 'string' ? req.body.groupId : '';
  const group = db.prepare('SELECT id FROM groups WHERE id = ? AND teacher_id = ?').get(groupId, req.userId);
  if (!group) return res.status(404).json({ error: 'GROUP_NOT_FOUND' });
  const deadlineRaw = req.body?.deadlineAt;
  const hasDeadline = Boolean(deadlineRaw && !Number.isNaN(Date.parse(deadlineRaw)));
  const deadlineAt = hasDeadline ? new Date(deadlineRaw).toISOString() : null;
  const members = db.prepare('SELECT user_id FROM group_members WHERE group_id = ?').all(groupId);
  const publishedAt = new Date().toISOString();
  const publish = db.transaction(() => {
    db.prepare(`
      UPDATE courses SET visibility = 'group', group_id = ?, published_at = ?, deadline_at = ?
      WHERE id = ? AND user_id = ?
    `).run(groupId, publishedAt, deadlineAt, course.id, req.userId);
    if (hasDeadline) {
      db.prepare('UPDATE topics SET deadline_at = ? WHERE course_id = ?').run(deadlineAt, course.id);
    }
    for (const member of members) enrollCourse(member.user_id, course.id);
  });
  publish();
  return res.json({ id: course.id, groupId, deadlineAt, publishedAt, status: 'ready' });
});

const editableMissionSchema = missionSchema.extend({
  quiz: z.array(missionSchema.shape.quiz.element).min(1).max(5),
});
router.patch('/courses/:courseId/topics/:topicId/mission', async (req, res, next) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'FORBIDDEN' });
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.published_at) return res.status(404).json({ error: 'COURSE_NOT_EDITABLE' });
  const parsed = editableMissionSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_MISSION' });
  const mission = db.prepare('SELECT id FROM missions WHERE topic_id = ?').get(req.params.topicId);
  const topic = db.prepare('SELECT * FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id);
  if (!mission || !topic) {
    return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  }
  try {
    const verification = await verifyMission({
      title: parsed.data.title,
      sourceText: topic.source_text,
      quiz: parsed.data.quiz,
      flashcards: parsed.data.flashcards,
    }, { model: process.env.LLM_MODEL });
    const flagged = Boolean(
      verification.flagged.questionIndexes.length
      || verification.flagged.flashcardIndexes.length
      || verification.error,
    );
    db.transaction(() => {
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
      db.prepare('UPDATE topics SET title = ?, flagged = ? WHERE id = ? AND course_id = ?')
        .run(parsed.data.title, Number(flagged), req.params.topicId, course.id);
    })();
    return res.json({
      topic: courseTopics(course.id, req.userId, true, true).find((item) => item.id === req.params.topicId),
      verification: { flagged, error: verification.error || null },
    });
  } catch (error) {
    return next(error);
  }
});

const regenerateItemSchema = z.object({
  kind: z.enum(['title', 'summary', 'flashcard', 'quiz', 'task']),
  index: z.number().int().min(0).optional(),
}).strict();
router.post('/courses/:courseId/topics/:topicId/regenerate-item', async (req, res, next) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'FORBIDDEN' });
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.published_at) return res.status(404).json({ error: 'COURSE_NOT_EDITABLE' });
  const topic = db.prepare('SELECT * FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id);
  const existing = db.prepare('SELECT * FROM missions WHERE topic_id = ?').get(req.params.topicId);
  if (!topic || !existing) return res.status(404).json({ error: 'MISSION_ITEM_NOT_FOUND' });
  const parsed = regenerateItemSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_MISSION_ITEM' });
  const { kind, index = 0 } = parsed.data;
  const mode = db.prepare('SELECT mode FROM documents WHERE id = ?').get(course.document_id)?.mode;
  try {
    const sourcePages = topic.source_pages_json ? JSON.parse(topic.source_pages_json) : [];
    const generated = await generateMission({
      title: topic.title,
      summary: existing.summary || '',
      difficulty: topic.difficulty || 'medium',
      sourceText: topic.source_text,
      keyConcepts: topic.key_concepts_json ? JSON.parse(topic.key_concepts_json) : [],
      definitions: topic.definitions_json ? JSON.parse(topic.definitions_json) : [],
      sourcePages,
    }, { generatedFromTitle: mode === 'syllabus' && Boolean(topic.generated_from_title) });
    const fields = {
      summary: existing.summary,
      flashcards: JSON.parse(existing.flashcards_json),
      quiz: JSON.parse(existing.quiz_json),
      tasks: JSON.parse(existing.tasks_json),
    };
    if (kind === 'title') {
      db.prepare('UPDATE topics SET title = ? WHERE id = ?').run(generated.title, topic.id);
    } else if (kind === 'summary') {
      fields.summary = generated.summary;
    } else {
      const field = kind === 'flashcard' ? 'flashcards' : kind === 'quiz' ? 'quiz' : 'tasks';
      if (!fields[field][index] || !generated[field][index]) return res.status(422).json({ error: 'MISSION_ITEM_NOT_GENERATED' });
      fields[field][index] = generated[field][index];
    }
    const verification = await verifyMission({
      title: kind === 'title' ? generated.title : topic.title,
      sourceText: topic.source_text,
      quiz: fields.quiz,
      flashcards: fields.flashcards,
    }, { model: process.env.LLM_MODEL });
    db.prepare(`
      UPDATE missions SET summary = ?, flashcards_json = ?, quiz_json = ?, tasks_json = ?
      WHERE topic_id = ?
    `).run(fields.summary, JSON.stringify(fields.flashcards), JSON.stringify(fields.quiz), JSON.stringify(fields.tasks), topic.id);
    db.prepare('UPDATE topics SET flagged = ? WHERE id = ?')
      .run(verification.flagged.questionIndexes.length || verification.flagged.flashcardIndexes.length || verification.error ? 1 : 0, topic.id);
    return res.json({ topic: courseTopics(course.id, req.userId, true, true).find((item) => item.id === topic.id) });
  } catch (error) {
    return next(error);
  }
});

const deleteItemSchema = z.object({
  kind: z.enum(['flashcard', 'task', 'quiz']),
  index: z.coerce.number().int().min(0),
}).strict();
router.delete('/courses/:courseId/topics/:topicId/mission-items/:kind/:index', (req, res) => {
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'FORBIDDEN' });
  const course = getOwnedCourse(req.userId, req.params.courseId);
  if (!course || course.published_at) return res.status(404).json({ error: 'COURSE_NOT_EDITABLE' });
  const topic = db.prepare('SELECT id FROM topics WHERE id = ? AND course_id = ?').get(req.params.topicId, course.id);
  const mission = db.prepare('SELECT flashcards_json, quiz_json, tasks_json FROM missions WHERE topic_id = ?').get(req.params.topicId);
  if (!topic || !mission) return res.status(404).json({ error: 'MISSION_ITEM_NOT_FOUND' });
  const parsed = deleteItemSchema.safeParse({ kind: req.params.kind, index: req.params.index });
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_MISSION_ITEM' });
  const field = parsed.data.kind === 'flashcard' ? 'flashcards' : parsed.data.kind === 'quiz' ? 'quiz' : 'tasks';
  const values = JSON.parse(mission[`${field}_json`]);
  const minimum = field === 'tasks' ? 2 : 1;
  if (!values[parsed.data.index]) return res.status(404).json({ error: 'MISSION_ITEM_NOT_FOUND' });
  if (values.length <= minimum) return res.status(409).json({ error: 'MINIMUM_MISSION_ITEMS' });
  values.splice(parsed.data.index, 1);
  db.prepare(`UPDATE missions SET ${field}_json = ? WHERE topic_id = ?`)
    .run(JSON.stringify(values), topic.id);
  return res.json({ topic: courseTopics(course.id, req.userId, true, true).find((item) => item.id === topic.id) });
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
