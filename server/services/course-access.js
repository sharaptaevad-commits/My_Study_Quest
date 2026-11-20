import { randomUUID } from 'node:crypto';
import { db } from '../db.js';

export function enrollCourse(userId, courseId) {
  const now = new Date().toISOString();
  db.prepare('INSERT OR IGNORE INTO course_enrollments (course_id, user_id, joined_at) VALUES (?, ?, ?)')
    .run(courseId, userId, now);
  const topics = db.prepare('SELECT id, ordinal FROM topics WHERE course_id = ? ORDER BY ordinal').all(courseId);
  const insertProgress = db.prepare(`
    INSERT OR IGNORE INTO topic_progress (user_id, topic_id, status)
    VALUES (?, ?, 'locked')
  `);
  for (const topic of topics) insertProgress.run(userId, topic.id);
  if (topics.length) {
    db.prepare(`
      UPDATE topic_progress SET status = 'available'
      WHERE user_id = ? AND topic_id = ? AND status = 'locked'
    `).run(userId, topics[0].id);
  }
}

export function canAccessCourse(userId, courseId) {
  return Boolean(db.prepare(`
    SELECT 1
    FROM courses c
    JOIN course_enrollments e ON e.course_id = c.id AND e.user_id = ?
    WHERE c.id = ? AND c.status IN ('ready', 'completed')
      AND (
        (c.visibility = 'personal' AND c.user_id = ?)
        OR (c.visibility = 'group' AND c.published_at IS NOT NULL)
      )
  `).get(userId, courseId, userId));
}

export function userOwnsCourse(userId, courseId) {
  return Boolean(db.prepare('SELECT 1 FROM courses WHERE id = ? AND user_id = ?').get(courseId, userId));
}

export function createGroupJoinCode() {
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const bytes = Buffer.from(randomUUID().replace(/-/g, ''), 'hex');
  return Array.from({ length: 8 }, (_, index) => alphabet[bytes[index] % alphabet.length]).join('');
}
