import { randomUUID } from 'node:crypto';
import express from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { requireAuth, requireRole } from '../auth.js';
import { generateAssessment, normalizeAnswer } from '../services/ai-assessment.js';
import { getLevelForXp } from '../config/gamification.js';
import { searchMaterialChunks, searchMaterialForQueries } from '../services/material-search.js';

const router = express.Router();
router.use(requireAuth);

const testSchema = z.object({
  topicId: z.string().min(1),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  count: z.number().int().min(1).max(50),
  types: z.array(z.enum(['single_choice', 'multi_choice', 'code_output', 'short_answer', 'practical'])).min(1),
  language: z.string().trim().min(2).max(20).default('kk'),
}).strict();

const taskSchema = z.object({
  topicId: z.string().min(1),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  type: z.enum(['single_choice', 'multi_choice', 'code_output', 'short_answer', 'practical']),
  language: z.string().trim().min(2).max(20).default('kk'),
}).strict();

const personalSchema = z.object({
  studentId: z.string().min(1),
  topicId: z.string().min(1),
}).strict();

function teacherTopic(topicId, teacherId) {
  return db.prepare(`
    SELECT t.id, t.title, t.source_text, t.key_concepts_json, t.definitions_json
    FROM topics t JOIN courses c ON c.id = t.course_id
    WHERE t.id = ? AND c.user_id = ?
  `).get(topicId, teacherId);
}

function topicContext(topic) {
  let subtopics = [];
  let skills = [];
  try { subtopics = JSON.parse(topic.key_concepts_json || '[]'); } catch {}
  try { skills = JSON.parse(topic.definitions_json || '[]'); } catch {}
  if (!subtopics.length) subtopics = [topic.title];
  if (!skills.length) skills = [topic.title];
  return { subtopics, skills };
}

function insertQuestions(draftId, questions) {
  const now = new Date().toISOString();
  const insert = db.prepare(`
    INSERT INTO ai_questions (
      id, draft_id, ordinal, type, subtopic, difficulty, question, code,
      options_json, correct_json, accepted_answers_json, rubric_json, max_points, explanation, topic
      , source_json
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  questions.forEach((item, index) => insert.run(
    randomUUID(), draftId, index, item.type, item.subtopic, item.difficulty,
    item.question, item.code || null,
    item.options ? JSON.stringify(item.options) : null,
    item.correct ? JSON.stringify(item.correct) : null,
    item.accepted_answers ? JSON.stringify(item.accepted_answers) : null,
    item.rubric ? JSON.stringify(item.rubric) : null,
    item.max_points || null, item.explanation, item.topic, item.source ? JSON.stringify(item.source) : null,
  ));
  db.prepare('UPDATE ai_drafts SET updated_at = ? WHERE id = ?').run(now, draftId);
}

function draftRows(draftId) {
  return db.prepare('SELECT * FROM ai_questions WHERE draft_id = ? ORDER BY ordinal').all(draftId);
}

function publicDraft(draft) {
  return {
    id: draft.id,
    topicId: draft.topic_id,
    kind: draft.kind,
    difficulty: draft.difficulty,
    language: draft.language,
    status: draft.status,
    studentId: draft.student_id,
    publishedAt: draft.published_at,
    questions: draftRows(draft.id).map((row) => ({
      id: row.id,
      type: row.type,
      subtopic: row.subtopic,
      difficulty: row.difficulty,
      topic: row.topic,
      question: row.question,
      code: row.code,
      options: row.options_json ? JSON.parse(row.options_json) : undefined,
      correct: row.correct_json ? JSON.parse(row.correct_json) : undefined,
      accepted_answers: row.accepted_answers_json ? JSON.parse(row.accepted_answers_json) : undefined,
      rubric: row.rubric_json ? JSON.parse(row.rubric_json) : undefined,
      max_points: row.max_points || undefined,
      explanation: row.explanation,
      source: row.source_json ? JSON.parse(row.source_json) : null,
    })),
  };
}

async function generateForTopic(userId, topic, context, parameters) {
  const materials = await searchMaterialChunks(
    userId,
    [topic.title, ...context.subtopics].join(' '),
    8,
    { topicId: topic.id },
  );
  const questions = await generateAssessment({
    topic: topic.title,
    subtopics: context.subtopics,
    skills: context.skills,
    ...parameters,
    materials,
  });
  const matches = await searchMaterialForQueries(
    userId,
    questions.map((question) => `${topic.title} ${question.subtopic} ${question.question}`),
    1,
    { topicId: topic.id },
  );
  return questions.map((question, index) => {
    const match = matches[index]?.[0];
    if (!match) return { ...question, source: null };
    return {
      ...question,
      source: {
        fileId: match.fileId,
        fileName: match.fileName,
        chunkId: match.id,
        sourceRef: match.source,
        excerpt: match.content.slice(0, 320),
      },
    };
  });
}

router.post('/generate/test', requireRole('teacher'), async (req, res, next) => {
  const parsed = testSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_GENERATE_TEST_REQUEST' });
  const topic = teacherTopic(parsed.data.topicId, req.userId);
  if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  try {
    const context = topicContext(topic);
    const questions = await generateForTopic(req.userId, topic, context, {
      difficulty: parsed.data.difficulty,
      count: parsed.data.count,
      types: parsed.data.types,
      language: parsed.data.language,
    });
    const now = new Date().toISOString();
    const draftId = randomUUID();
    db.prepare(`
      INSERT INTO ai_drafts (id, teacher_id, topic_id, kind, difficulty, language, status, created_at, updated_at)
      VALUES (?, ?, ?, 'test', ?, ?, 'draft', ?, ?)
    `).run(draftId, req.userId, topic.id, parsed.data.difficulty, parsed.data.language, now, now);
    insertQuestions(draftId, questions);
    return res.status(201).json({ draftId, status: 'draft', questions: publicDraft(db.prepare('SELECT * FROM ai_drafts WHERE id = ?').get(draftId)).questions });
  } catch (error) {
    return next(error);
  }
});

router.post('/generate/task', requireRole('teacher'), async (req, res, next) => {
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_GENERATE_TASK_REQUEST' });
  const topic = teacherTopic(parsed.data.topicId, req.userId);
  if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
  try {
    const context = topicContext(topic);
    const questions = await generateForTopic(req.userId, topic, context, {
      difficulty: parsed.data.difficulty,
      count: 1,
      types: [parsed.data.type],
      language: parsed.data.language,
    });
    const now = new Date().toISOString();
    const draftId = randomUUID();
    db.prepare(`
      INSERT INTO ai_drafts (id, teacher_id, topic_id, kind, difficulty, language, status, created_at, updated_at)
      VALUES (?, ?, ?, 'task', ?, ?, 'draft', ?, ?)
    `).run(draftId, req.userId, topic.id, parsed.data.difficulty, parsed.data.language, now, now);
    insertQuestions(draftId, questions);
    return res.status(201).json({ draftId, status: 'draft', questions: publicDraft(db.prepare('SELECT * FROM ai_drafts WHERE id = ?').get(draftId)).questions });
  } catch (error) {
    return next(error);
  }
});

router.post('/generate/personal', requireRole('teacher'), async (req, res, next) => {
  const parsed = personalSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_PERSONAL_REQUEST' });
  const topic = teacherTopic(parsed.data.topicId, req.userId);
  const student = db.prepare("SELECT id FROM users WHERE id = ? AND role = 'student'").get(parsed.data.studentId);
  if (!topic || !student) return res.status(404).json({ error: 'TOPIC_OR_STUDENT_NOT_FOUND' });
  try {
    const lastAttempts = db.prepare(`
      SELECT a.results_json, a.submitted_at
      FROM ai_attempts a JOIN ai_tests t ON t.id = a.test_id
      WHERE a.student_id = ? AND t.topic_id = ?
      ORDER BY a.submitted_at DESC LIMIT 5
    `).all(student.id, topic.id);
    let mastery = 100;
    const weakSubtopics = new Set();
    if (lastAttempts.length) {
      let correct = 0;
      let total = 0;
      for (const attempt of lastAttempts) {
        const results = JSON.parse(attempt.results_json);
        results.forEach((result) => {
          total += 1;
          if (result.correct) correct += 1;
          else if (result.subtopic) weakSubtopics.add(result.subtopic);
        });
      }
      mastery = total ? Math.round((correct / total) * 100) : 100;
    }
    const difficulty = mastery < 50 ? 'easy' : mastery <= 80 ? 'medium' : 'hard';
    const types = mastery < 50
      ? ['single_choice', 'short_answer']
      : mastery <= 80
        ? ['single_choice', 'multi_choice', 'short_answer']
        : ['practical', 'code_output'];
    const context = topicContext(topic);
    const questions = await generateForTopic(req.userId, topic, context, {
      difficulty,
      count: 5,
      types,
      language: 'kk',
      weakSubtopics: [...weakSubtopics],
    });
    const now = new Date().toISOString();
    const draftId = randomUUID();
    db.prepare(`
      INSERT INTO ai_drafts (id, teacher_id, topic_id, kind, difficulty, language, status, student_id, created_at, updated_at)
      VALUES (?, ?, ?, 'personal', ?, 'kk', 'draft', ?, ?, ?)
    `).run(draftId, req.userId, topic.id, difficulty, student.id, now, now);
    insertQuestions(draftId, questions);
    return res.status(201).json({ draftId, status: 'draft', mastery, difficulty, weakSubtopics: [...weakSubtopics], questions: publicDraft(db.prepare('SELECT * FROM ai_drafts WHERE id = ?').get(draftId)).questions });
  } catch (error) {
    return next(error);
  }
});

router.get('/drafts/:id', requireRole('teacher'), (req, res) => {
  const draft = db.prepare('SELECT * FROM ai_drafts WHERE id = ? AND teacher_id = ?').get(req.params.id, req.userId);
  if (!draft) return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  return res.json(publicDraft(draft));
});

router.get('/drafts', requireRole('teacher'), (req, res) => {
  const drafts = db.prepare('SELECT * FROM ai_drafts WHERE teacher_id = ? ORDER BY created_at DESC').all(req.userId);
  return res.json(drafts.map(publicDraft));
});

const editSchema = z.object({
  question: z.string().trim().min(1).optional(),
  explanation: z.string().trim().min(1).optional(),
  subtopic: z.string().trim().min(1).optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  options: z.array(z.string().trim().min(1)).optional(),
  correct: z.array(z.number().int().min(0)).optional(),
  accepted_answers: z.array(z.string().trim().min(1)).optional(),
  rubric: z.array(z.object({ criterion: z.string().trim().min(1), points: z.number().int().min(1) })).optional(),
  max_points: z.number().int().min(1).optional(),
}).strict();

router.patch('/drafts/:draftId/questions/:questionId', requireRole('teacher'), (req, res) => {
  const parsed = editSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_QUESTION_EDIT' });
  const draft = db.prepare('SELECT id FROM ai_drafts WHERE id = ? AND teacher_id = ? AND status = \'draft\'').get(req.params.draftId, req.userId);
  if (!draft) return res.status(404).json({ error: 'DRAFT_NOT_EDITABLE' });
  const row = db.prepare('SELECT * FROM ai_questions WHERE id = ? AND draft_id = ?').get(req.params.questionId, draft.id);
  if (!row) return res.status(404).json({ error: 'QUESTION_NOT_FOUND' });
  db.prepare(`
    UPDATE ai_questions SET
      question = COALESCE(?, question),
      explanation = COALESCE(?, explanation),
      subtopic = COALESCE(?, subtopic),
      difficulty = COALESCE(?, difficulty),
      options_json = CASE WHEN ? IS NULL THEN options_json ELSE ? END,
      correct_json = CASE WHEN ? IS NULL THEN correct_json ELSE ? END,
      accepted_answers_json = CASE WHEN ? IS NULL THEN accepted_answers_json ELSE ? END,
      rubric_json = CASE WHEN ? IS NULL THEN rubric_json ELSE ? END,
      max_points = COALESCE(?, max_points)
    WHERE id = ?
  `).run(
    parsed.data.question, parsed.data.explanation, parsed.data.subtopic, parsed.data.difficulty,
    parsed.data.options ? JSON.stringify(parsed.data.options) : null, parsed.data.options ? JSON.stringify(parsed.data.options) : null,
    parsed.data.correct ? JSON.stringify(parsed.data.correct) : null, parsed.data.correct ? JSON.stringify(parsed.data.correct) : null,
    parsed.data.accepted_answers ? JSON.stringify(parsed.data.accepted_answers) : null, parsed.data.accepted_answers ? JSON.stringify(parsed.data.accepted_answers) : null,
    parsed.data.rubric ? JSON.stringify(parsed.data.rubric) : null, parsed.data.rubric ? JSON.stringify(parsed.data.rubric) : null,
    parsed.data.max_points || null, row.id,
  );
  db.prepare('UPDATE ai_drafts SET updated_at = ? WHERE id = ?').run(new Date().toISOString(), draft.id);
  return res.json(publicDraft(db.prepare('SELECT * FROM ai_drafts WHERE id = ?').get(draft.id)));
});

router.delete('/drafts/:draftId/questions/:questionId', requireRole('teacher'), (req, res) => {
  const draft = db.prepare('SELECT id FROM ai_drafts WHERE id = ? AND teacher_id = ? AND status = \'draft\'').get(req.params.draftId, req.userId);
  if (!draft) return res.status(404).json({ error: 'DRAFT_NOT_EDITABLE' });
  const result = db.prepare('DELETE FROM ai_questions WHERE id = ? AND draft_id = ?').run(req.params.questionId, draft.id);
  if (!result.changes) return res.status(404).json({ error: 'QUESTION_NOT_FOUND' });
  db.prepare('UPDATE ai_drafts SET updated_at = ? WHERE id = ?').run(new Date().toISOString(), draft.id);
  return res.json({ deleted: true });
});

router.post('/drafts/:draftId/questions/:questionId/regenerate', requireRole('teacher'), async (req, res, next) => {
  const draft = db.prepare('SELECT * FROM ai_drafts WHERE id = ? AND teacher_id = ? AND status = \'draft\'').get(req.params.draftId, req.userId);
  const row = draft ? db.prepare('SELECT * FROM ai_questions WHERE id = ? AND draft_id = ?').get(req.params.questionId, draft.id) : null;
  if (!draft || !row) return res.status(404).json({ error: 'DRAFT_OR_QUESTION_NOT_FOUND' });
  const topic = teacherTopic(draft.topic_id, req.userId);
  try {
    const context = topicContext(topic);
    const questions = await generateForTopic(req.userId, topic, context, {
      difficulty: row.difficulty,
      count: 1,
      types: [row.type],
      language: draft.language,
    });
    const item = questions[0];
    db.prepare(`
      UPDATE ai_questions SET subtopic=?, difficulty=?, question=?, code=?, options_json=?, correct_json=?,
        accepted_answers_json=?, rubric_json=?, max_points=?, explanation=?, topic=?, source_json=? WHERE id=?
    `).run(item.subtopic, item.difficulty, item.question, item.code || null,
      item.options ? JSON.stringify(item.options) : null,
      item.correct ? JSON.stringify(item.correct) : null,
      item.accepted_answers ? JSON.stringify(item.accepted_answers) : null,
      item.rubric ? JSON.stringify(item.rubric) : null, item.max_points || null,
      item.explanation, item.topic, item.source ? JSON.stringify(item.source) : null, row.id);
    return res.json(publicDraft(draft));
  } catch (error) {
    return next(error);
  }
});

router.post('/drafts/:id/publish', requireRole('teacher'), (req, res) => {
  const draft = db.prepare('SELECT * FROM ai_drafts WHERE id = ? AND teacher_id = ? AND status = ?')
    .get(req.params.id, req.userId, 'draft');
  if (!draft) return res.status(404).json({ error: 'DRAFT_NOT_FOUND' });
  const questions = draftRows(draft.id);
  if (!questions.length) return res.status(409).json({ error: 'DRAFT_HAS_NO_QUESTIONS' });
  const now = new Date().toISOString();
  db.transaction(() => {
    db.prepare('UPDATE ai_drafts SET status = ?, published_at = ?, updated_at = ? WHERE id = ?')
      .run('published', now, now, draft.id);
    db.prepare(`
      INSERT INTO ai_tests (id, draft_id, topic_id, title, published_at)
      VALUES (?, ?, ?, ?, ?)
    `).run(randomUUID(), draft.id, draft.topic_id, 'AI тесті', now);
  })();
  const test = db.prepare('SELECT * FROM ai_tests WHERE draft_id = ?').get(draft.id);
  return res.json({ draftId: draft.id, testId: test.id, status: 'published', publishedAt: now });
});

function seedNumber(seed) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle(items, seed) {
  const copy = [...items];
  let state = seedNumber(seed) || 1;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

router.get('/tests', requireAuth, (req, res) => {
  let tests;
  if (req.user.role === 'teacher') {
    tests = db.prepare(`
      SELECT t.id, t.title, t.published_at, d.topic_id, d.difficulty, d.student_id
      FROM ai_tests t JOIN ai_drafts d ON d.id = t.draft_id
      WHERE d.teacher_id = ? ORDER BY t.published_at DESC
    `).all(req.userId);
  } else {
    tests = db.prepare(`
      SELECT t.id, t.title, t.published_at, d.topic_id, d.difficulty, d.student_id
      FROM ai_tests t JOIN ai_drafts d ON d.id = t.draft_id
      WHERE d.student_id IS NULL OR d.student_id = ?
      ORDER BY t.published_at DESC
    `).all(req.userId);
  }
  return res.json(tests);
});

router.get('/tests/:testId', requireAuth, (req, res) => {
  const test = db.prepare(`
    SELECT t.*, d.student_id
    FROM ai_tests t JOIN ai_drafts d ON d.id = t.draft_id
  `).get(req.params.testId);
  if (!test) return res.status(404).json({ error: 'TEST_NOT_FOUND' });
  if (test.student_id && test.student_id !== req.userId) return res.status(403).json({ error: 'FORBIDDEN' });
  if (!req.user) return res.status(401).json({ error: 'AUTHENTICATION_REQUIRED' });
  const seed = `${req.userId}:${test.id}`;
  const rows = db.prepare(`
    SELECT * FROM ai_questions WHERE draft_id = ? ORDER BY ordinal
  `).all(test.draft_id);
  const shuffledRows = seededShuffle(rows, seed);
  const questions = shuffledRows.map((row) => {
    const base = {
      id: row.id,
      type: row.type,
      subtopic: row.subtopic,
      difficulty: row.difficulty,
      topic: row.topic,
      question: row.question,
      code: row.code,
      rubric: row.rubric_json ? JSON.parse(row.rubric_json) : undefined,
      max_points: row.max_points || undefined,
      source: row.source_json ? JSON.parse(row.source_json) : null,
    };
    if (row.options_json) {
      const originalOptions = JSON.parse(row.options_json);
      const originalCorrect = row.correct_json ? JSON.parse(row.correct_json) : [];
      const indexed = originalOptions.map((text, index) => ({ text, index }));
      const shuffled = seededShuffle(indexed, `${seed}:${row.id}`);
      base.options = shuffled.map((item) => item.text);
      base.optionMap = shuffled.map((item) => item.index);
      base.correct = undefined;
    }
    return base;
  });
  return res.json({ testId: test.id, title: test.title, questions });
});

const submitSchema = z.object({
  answers: z.array(z.object({
    questionId: z.string().min(1),
    answer: z.union([z.number().int().min(0), z.string(), z.array(z.number().int().min(0))]),
  })).min(1),
}).strict();

router.post('/tests/:testId/submit', requireAuth, async (req, res, next) => {
  if (req.user.role !== 'student') return res.status(403).json({ error: 'FORBIDDEN' });
  const parsed = submitSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_TEST_ANSWERS' });
  const test = db.prepare(`
    SELECT t.*, d.student_id
    FROM ai_tests t JOIN ai_drafts d ON d.id = t.draft_id
  `).get(req.params.testId);
  if (!test) return res.status(404).json({ error: 'TEST_NOT_FOUND' });
  if (test.student_id && test.student_id !== req.userId) return res.status(403).json({ error: 'FORBIDDEN' });
  const seed = `${req.userId}:${test.id}`;
  const rows = db.prepare('SELECT * FROM ai_questions WHERE draft_id = ?').all(test.draft_id);
  const rowMap = new Map(rows.map((row) => [row.id, row]));
  let pendingReview = false;
  let correctCount = 0;
  const results = [];

  try {
    for (const submitted of parsed.data.answers) {
      const row = rowMap.get(submitted.questionId);
      if (!row) continue;
      let correct = false;
      let score = null;
      let feedback = null;
      if (row.type === 'practical') {
        pendingReview = true;
        const grade = await gradePractical({
          question: row.question,
          rubric: row.rubric_json ? JSON.parse(row.rubric_json) : [],
          max_points: row.max_points,
        }, String(submitted.answer));
        score = grade.preliminary_score;
        feedback = grade.feedback;
      } else if (row.type === 'short_answer') {
        const accepted = row.accepted_answers_json ? JSON.parse(row.accepted_answers_json) : [];
        correct = accepted.some((answer) => normalizeAnswer(answer) === normalizeAnswer(submitted.answer));
      } else {
        const originalCorrect = row.correct_json ? JSON.parse(row.correct_json) : [];
        const originalOptions = row.options_json ? JSON.parse(row.options_json) : [];
        const indexed = originalOptions.map((text, index) => ({ text, index }));
        const shuffled = seededShuffle(indexed, `${seed}:${row.id}`);
        const mappedCorrect = shuffled
          .map((item, index) => ({ original: item.index, shown: index }))
          .filter((item) => originalCorrect.includes(item.original))
          .map((item) => item.shown);
        const answerIndexes = Array.isArray(submitted.answer) ? submitted.answer : [submitted.answer];
        correct = mappedCorrect.length === answerIndexes.length
          && mappedCorrect.every((index) => answerIndexes.includes(index));
      }
      if (correct) correctCount += 1;
      results.push({
        questionId: row.id,
        subtopic: row.subtopic,
        correct,
        score,
        feedback,
        explanation: row.explanation,
        correctAnswer: row.type === 'short_answer'
          ? (row.accepted_answers_json ? JSON.parse(row.accepted_answers_json)[0] : null)
          : undefined,
        source: row.source_json ? JSON.parse(row.source_json) : null,
      });
    }
  } catch (error) {
    return next(error);
  }

  const total = rows.length;
  const percentage = total ? (correctCount / total) * 100 : 0;
  let xp = 0;
  if (!pendingReview) {
    for (const row of rows) {
      const result = results.find((item) => item.questionId === row.id);
      if (result?.correct) xp += row.difficulty === 'easy' ? 10 : row.difficulty === 'medium' ? 20 : 35;
    }
    xp += percentage >= 100 ? 50 : percentage >= 80 ? 30 : percentage >= 60 ? 15 : 0;
  }

  const now = new Date().toISOString();
  const attemptId = randomUUID();
  const attemptStatus = pendingReview ? 'pending_review' : 'submitted';
  db.transaction(() => {
    db.prepare(`
      INSERT INTO ai_attempts (
        id, test_id, student_id, answers_json, results_json, correct_count, total_questions, xp_awarded, status, submitted_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(attemptId, test.id, req.userId, JSON.stringify(parsed.data.answers), JSON.stringify(results),
      correctCount, total, xp, attemptStatus, now);
    if (xp > 0) {
      const xpEvent = db.prepare('INSERT OR IGNORE INTO xp_events (id, user_id, event_key, amount, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(randomUUID(), req.userId, `ai-test:${test.id}:${attemptId}`, xp, now);
      if (xpEvent.changes) {
        const user = db.prepare('SELECT total_xp FROM users WHERE id = ?').get(req.userId);
        db.prepare('UPDATE users SET total_xp = ?, level = ? WHERE id = ?')
          .run(user.total_xp + xp, getLevelForXp(user.total_xp + xp), req.userId);
      }
    }
  })();
  return res.json({
    attemptId,
    status: attemptStatus,
    correctCount,
    totalQuestions: total,
    percentage: Math.round(percentage),
    xpAwarded: xp,
    results,
  });
});

const practicalReviewSchema = z.object({
  finalScore: z.number().int().min(0),
  feedback: z.string().trim().min(1),
}).strict();

router.post('/practical/:attemptId/review', requireRole('teacher'), (req, res) => {
  const parsed = practicalReviewSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_PRACTICAL_REVIEW' });
  const attempt = db.prepare(`
    SELECT a.*
    FROM ai_attempts a JOIN ai_tests t ON t.id = a.test_id JOIN ai_drafts d ON d.id = t.draft_id
    WHERE a.id = ? AND d.teacher_id = ?
  `).get(req.params.attemptId, req.userId);
  if (!attempt) return res.status(404).json({ error: 'ATTEMPT_NOT_FOUND' });
  const results = JSON.parse(attempt.results_json);
  let xp = 0;
  const now = new Date().toISOString();
  db.transaction(() => {
    results.forEach((result) => {
      if (result.score !== null) result.finalScore = parsed.data.finalScore;
      result.feedback = parsed.data.feedback;
    });
    const totalRow = db.prepare('SELECT max_points FROM ai_questions WHERE draft_id = (SELECT draft_id FROM ai_tests WHERE id = ?) AND type = \'practical\' LIMIT 1')
      .get(attempt.test_id);
    const maxPoints = totalRow?.max_points || parsed.data.finalScore || 1;
    xp = parsed.data.finalScore >= maxPoints ? 35 : 20;
    db.prepare('UPDATE ai_attempts SET results_json=?, status=\'submitted\', xp_awarded=xp_awarded+? WHERE id=?')
      .run(JSON.stringify(results), xp, attempt.id);
    const xpEvent = db.prepare('INSERT OR IGNORE INTO xp_events (id, user_id, event_key, amount, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(randomUUID(), attempt.student_id, `ai-practical:${attempt.id}`, xp, now);
    if (xpEvent.changes) {
      const user = db.prepare('SELECT total_xp FROM users WHERE id = ?').get(attempt.student_id);
      db.prepare('UPDATE users SET total_xp=?, level=? WHERE id=?')
        .run(user.total_xp + xp, getLevelForXp(user.total_xp + xp), attempt.student_id);
    }
  })();
  return res.json({ attemptId: attempt.id, status: 'submitted', finalScore: parsed.data.finalScore, xpAwarded: xp });
});

export default router;
