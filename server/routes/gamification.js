import { randomUUID } from 'node:crypto';
import express from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { requireAuth } from '../auth.js';
import {
  calculateMissionXp,
  DAILY_MISSION_XP_CAP,
  FOCUS_SESSIONS_PER_DAY,
  FOCUS_XP_PER_SESSION,
  getCurrentStreak,
  getLevelForXp,
  getNextStreak,
  XP_PER_LEVEL,
} from '../config/gamification.js';

const router = express.Router();
router.use(requireAuth);
const completionSchema = z.object({ answers: z.array(z.number().int().min(0).max(3)).min(1).max(5) }).strict();
const reviewAnswerSchema = z.object({ answer: z.number().int().min(0).max(3) }).strict();
const REVIEW_INTERVAL_DAYS = [1, 3, 7];

function currentDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function unlockAchievement(userId, key, now) {
  const result = db.prepare(`
    INSERT OR IGNORE INTO achievements (user_id, achievement_key, unlocked_at)
    VALUES (?, ?, ?)
  `).run(userId, key, now);
  return result.changes > 0;
}

function missionForUser(userId, courseId, missionId) {
  return db.prepare(`
    SELECT m.*, t.id AS topic_id, t.status AS topic_status, t.ordinal, c.id AS course_id
    FROM missions m
    JOIN topics t ON t.id = m.topic_id
    JOIN courses c ON c.id = t.course_id
    WHERE m.id = ? AND c.id = ? AND c.user_id = ? AND c.status IN ('ready', 'completed')
  `).get(missionId, courseId, userId);
}

function createReview(userId, missionId, questionIndex, now) {
  const dueAt = new Date(Date.parse(now) + REVIEW_INTERVAL_DAYS[0] * 86400000).toISOString();
  const existing = db.prepare(`
    SELECT id, completed_at FROM review_queue
    WHERE user_id = ? AND mission_id = ? AND question_index = ?
  `).get(userId, missionId, questionIndex);
  if (!existing) {
    db.prepare(`
      INSERT INTO review_queue (id, user_id, mission_id, question_index, due_at, interval_index)
      VALUES (?, ?, ?, ?, ?, 0)
    `).run(randomUUID(), userId, missionId, questionIndex, dueAt);
  } else if (existing.completed_at) {
    db.prepare(`
      UPDATE review_queue
      SET due_at = ?, interval_index = 0, completed_at = NULL
      WHERE id = ?
    `).run(dueAt, existing.id);
  }
}

router.get('/gamification', (req, res) => {
  const user = db.prepare('SELECT total_xp, level, streak_days, last_mission_date FROM users WHERE id = ?').get(req.userId);
  const achievements = db.prepare('SELECT achievement_key, unlocked_at FROM achievements WHERE user_id = ? ORDER BY unlocked_at').all(req.userId);
  const streak = getCurrentStreak(user.streak_days, user.last_mission_date, currentDateKey());
  if (streak !== user.streak_days) db.prepare('UPDATE users SET streak_days = ? WHERE id = ?').run(streak, req.userId);
  const today = new Date();
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - (6 - index)));
    const key = currentDateKey(date);
    const activity = db.prepare('SELECT completed_missions FROM daily_activity WHERE user_id = ? AND activity_date = ?').get(req.userId, key);
    return { date: key, completed: Boolean(activity?.completed_missions), isToday: index === 6 };
  });
  return res.json({
    totalXp: user.total_xp,
    level: user.level,
    streak,
    lastMissionDate: user.last_mission_date,
    xpPerLevel: XP_PER_LEVEL,
    dailyMissionXpCap: DAILY_MISSION_XP_CAP,
    achievements,
    weeklyActivity,
  });
});

router.get('/coach/recommendation', (req, res) => {
  const weakTopic = db.prepare(`
    SELECT c.id AS course_id, c.title AS course_title, t.id AS topic_id, t.title AS topic_title,
      AVG(a.correct_count) AS average_correct
    FROM quiz_attempts a
    JOIN missions m ON m.id = a.mission_id
    JOIN topics t ON t.id = m.topic_id
    JOIN courses c ON c.id = t.course_id
    WHERE a.user_id = ? AND c.status IN ('ready', 'completed')
    GROUP BY c.id, t.id
    ORDER BY average_correct ASC, MAX(a.submitted_at) DESC
    LIMIT 1
  `).get(req.userId);
  const nextTopic = db.prepare(`
    SELECT c.id AS course_id, c.title AS course_title, t.id AS topic_id, t.title AS topic_title
    FROM topics t JOIN courses c ON c.id = t.course_id
    WHERE c.user_id = ? AND c.status = 'ready' AND t.status = 'available'
    ORDER BY c.created_at, t.ordinal
    LIMIT 1
  `).get(req.userId);
  const recommendation = weakTopic && weakTopic.average_correct < 4 ? weakTopic : nextTopic;
  if (!recommendation) return res.json(null);
  return res.json({
    courseId: recommendation.course_id,
    courseTitle: recommendation.course_title,
    topicId: recommendation.topic_id,
    topicTitle: recommendation.topic_title,
    isWeakArea: Boolean(weakTopic && weakTopic.average_correct < 4 && recommendation.topic_id === weakTopic.topic_id),
    reviewMinutes: 10,
  });
});

router.post('/courses/:courseId/missions/:missionId/complete', (req, res) => {
  const parsed = completionSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_ANSWERS' });
  const mission = missionForUser(req.userId, req.params.courseId, req.params.missionId);
  if (!mission || mission.topic_status === 'locked') return res.status(404).json({ error: 'MISSION_NOT_AVAILABLE' });
  const quiz = JSON.parse(mission.quiz_json);
  const answers = parsed.data.answers;
  const correctCount = quiz.reduce((count, question, index) => count + (question.correctIndex === answers[index] ? 1 : 0), 0);
  const questionResults = quiz.map((question, index) => ({
    correct: question.correctIndex === answers[index],
    explanation: question.explanation,
  }));
  const now = new Date().toISOString();
  const today = currentDateKey();
  const attemptCount = db.prepare('SELECT COUNT(*) AS count FROM quiz_attempts WHERE user_id = ? AND mission_id = ?').get(req.userId, mission.id).count;
  const firstTry = attemptCount === 0;
  const baseEventKey = `mission:${mission.id}:base`;
  const quizEventKey = `mission:${mission.id}:quiz:${today}:${attemptCount + 1}`;
  const baseAlreadyAwarded = Boolean(db.prepare('SELECT 1 FROM xp_events WHERE user_id = ? AND event_key = ?').get(req.userId, baseEventKey));
  const dailyXp = db.prepare(`
    SELECT COALESCE(SUM(amount), 0) AS total
    FROM xp_events WHERE user_id = ? AND mission_id = ? AND substr(created_at, 1, 10) = ?
  `).get(req.userId, mission.id, today).total;
  const award = calculateMissionXp({
    difficulty: mission.difficulty,
    correctCount,
    totalQuestions: quiz.length,
    firstTry,
    baseAlreadyAwarded,
    quizAlreadyAwarded: false,
    dailyXp,
  });
  const topicWasCompleted = mission.topic_status === 'completed';
  const unlocked = [];

  const complete = db.transaction(() => {
    let awardedXp = 0;
    db.prepare(`
      INSERT INTO quiz_attempts (id, user_id, mission_id, answers_json, correct_count, first_try, submitted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(randomUUID(), req.userId, mission.id, JSON.stringify(answers), correctCount, Number(firstTry), now);

    if (award.base > 0) {
      const event = db.prepare('INSERT OR IGNORE INTO xp_events (id, user_id, mission_id, event_key, amount, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(randomUUID(), req.userId, mission.id, baseEventKey, award.base, now);
      if (event.changes) awardedXp += award.base;
    }
    if (award.quiz > 0) {
      const event = db.prepare('INSERT OR IGNORE INTO xp_events (id, user_id, mission_id, event_key, amount, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(randomUUID(), req.userId, mission.id, quizEventKey, award.quiz, now);
      if (event.changes) awardedXp += award.quiz;
    }
    quiz.forEach((question, questionIndex) => {
      if (question.correctIndex === answers[questionIndex]) {
        db.prepare(`
          UPDATE review_queue SET completed_at = ?
          WHERE user_id = ? AND mission_id = ? AND question_index = ? AND completed_at IS NULL
        `).run(now, req.userId, mission.id, questionIndex);
      } else {
        createReview(req.userId, mission.id, questionIndex, now);
      }
    });

    if (!topicWasCompleted) {
      db.prepare('UPDATE topics SET status = ? WHERE id = ?').run('completed', mission.topic_id);
      db.prepare(`
        UPDATE topics SET status = 'available'
        WHERE course_id = ? AND ordinal = ? AND status = 'locked'
      `).run(mission.course_id, mission.ordinal + 1);
      db.prepare(`
        INSERT INTO daily_activity (user_id, activity_date, completed_missions)
        VALUES (?, ?, 1)
        ON CONFLICT(user_id, activity_date) DO UPDATE SET completed_missions = completed_missions + 1
      `).run(req.userId, today);

      const user = db.prepare('SELECT streak_days, last_mission_date FROM users WHERE id = ?').get(req.userId);
      const streak = getNextStreak(user.streak_days, user.last_mission_date, today);
      db.prepare('UPDATE users SET streak_days = ?, last_mission_date = ? WHERE id = ?').run(streak, today, req.userId);
      if (unlockAchievement(req.userId, 'first_mission', now)) unlocked.push('first_mission');
      if (streak >= 3 && unlockAchievement(req.userId, 'three_day_streak', now)) unlocked.push('three_day_streak');
    }

    if (firstTry && correctCount === quiz.length && unlockAchievement(req.userId, 'perfect_quiz', now)) unlocked.push('perfect_quiz');

    const remaining = db.prepare('SELECT COUNT(*) AS count FROM topics WHERE course_id = ? AND status != ?').get(mission.course_id, 'completed').count;
    if (remaining === 0) {
      db.prepare('UPDATE courses SET status = ? WHERE id = ?').run('completed', mission.course_id);
      if (unlockAchievement(req.userId, 'course_completed', now)) unlocked.push('course_completed');
    }

    const xpUpdate = db.prepare(`
      UPDATE users SET total_xp = total_xp + ?, level = ?
      WHERE id = ?
    `);
    const user = db.prepare('SELECT total_xp FROM users WHERE id = ?').get(req.userId);
    const totalXp = user.total_xp + awardedXp;
    xpUpdate.run(awardedXp, getLevelForXp(totalXp), req.userId);
    return {
      user: db.prepare('SELECT total_xp, level, streak_days FROM users WHERE id = ?').get(req.userId),
      awardedXp,
    };
  });

  const result = complete();
  return res.json({
    correct_count: correctCount,
    total_questions: quiz.length,
    xp_awarded: result.awardedXp,
    total_xp: result.user.total_xp,
    level: result.user.level,
    streak: result.user.streak_days,
    first_try: firstTry,
    achievements: unlocked,
    questionResults,
  });
});

router.get('/reviews', (req, res) => {
  const due = db.prepare(`
    SELECT r.id, r.question_index, t.title AS topic_title, m.quiz_json
    FROM review_queue r
    JOIN missions m ON m.id = r.mission_id
    JOIN topics t ON t.id = m.topic_id
    WHERE r.user_id = ? AND r.completed_at IS NULL AND r.due_at <= ?
    ORDER BY r.due_at
  `).all(req.userId, new Date().toISOString());
  return res.json(due.map((review) => {
    const question = JSON.parse(review.quiz_json)[review.question_index];
    return {
      id: review.id,
      topicTitle: review.topic_title,
      question: question.question,
      options: question.options,
    };
  }));
});

router.post('/reviews/:reviewId/answer', (req, res) => {
  const parsed = reviewAnswerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_ANSWER' });
  const review = db.prepare(`
    SELECT r.*, m.quiz_json
    FROM review_queue r JOIN missions m ON m.id = r.mission_id
    WHERE r.id = ? AND r.user_id = ? AND r.completed_at IS NULL AND r.due_at <= ?
  `).get(req.params.reviewId, req.userId, new Date().toISOString());
  if (!review) return res.status(404).json({ error: 'REVIEW_NOT_DUE' });
  const question = JSON.parse(review.quiz_json)[review.question_index];
  const correct = parsed.data.answer === question.correctIndex;
  if (correct) {
    db.prepare('UPDATE review_queue SET completed_at = ? WHERE id = ?').run(new Date().toISOString(), review.id);
  } else {
    const nextInterval = Math.min(review.interval_index + 1, REVIEW_INTERVAL_DAYS.length - 1);
    const nextDue = new Date(Date.now() + REVIEW_INTERVAL_DAYS[nextInterval] * 86400000).toISOString();
    db.prepare('UPDATE review_queue SET interval_index = ?, due_at = ? WHERE id = ?').run(nextInterval, nextDue, review.id);
  }
  return res.json({ correct, nextDueAt: correct ? null : db.prepare('SELECT due_at FROM review_queue WHERE id = ?').get(review.id).due_at });
});

const focusSessionSchema = z
  .object({ minutes: z.number().int().min(1).max(120).default(25) })
  .strict();

router.post('/focus/sessions', (req, res) => {
  const parsed = focusSessionSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_FOCUS_SESSION' });
  const now = new Date().toISOString();
  const today = currentDateKey();
  const sessionsToday = db.prepare(
    "SELECT COUNT(*) AS count FROM xp_events WHERE user_id = ? AND substr(created_at, 1, 10) = ? AND event_key LIKE 'focus:%'",
  ).get(req.userId, today).count;

  if (sessionsToday >= FOCUS_SESSIONS_PER_DAY) {
    const user = db.prepare('SELECT total_xp, level FROM users WHERE id = ?').get(req.userId);
    return res.json({ awardedXp: 0, capped: true, totalXp: user.total_xp, level: user.level });
  }

  const eventKey = `focus:${today}:${sessionsToday + 1}:${req.userId}`;

  const awardedXp = FOCUS_XP_PER_SESSION;
  const user = db.prepare('SELECT total_xp FROM users WHERE id = ?').get(req.userId);
  const totalXp = user.total_xp + awardedXp;
  db.prepare('INSERT INTO xp_events (id, user_id, event_key, amount, created_at) VALUES (?, ?, ?, ?, ?)').run(
    randomUUID(), req.userId, eventKey, awardedXp, now,
  );
  db.prepare('UPDATE users SET total_xp = ?, level = ? WHERE id = ?').run(totalXp, getLevelForXp(totalXp), req.userId);
  return res.json({ awardedXp, capped: false, totalXp, level: getLevelForXp(totalXp) });
});

export default router;
