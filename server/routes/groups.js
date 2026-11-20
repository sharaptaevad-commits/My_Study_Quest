import { randomUUID } from 'node:crypto';
import express from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { requireAuth, requireRole } from '../auth.js';
import { createGroupJoinCode, enrollCourse } from '../services/course-access.js';

const router = express.Router();
const createGroupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  leaderboardEnabled: z.boolean().default(false),
}).strict();
const updateGroupSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  leaderboardEnabled: z.boolean().optional(),
}).strict().refine((value) => Object.keys(value).length > 0);
const joinGroupSchema = z.object({ joinCode: z.string().trim().min(6).max(12) }).strict();

function groupForMember(groupId, userId) {
  return db.prepare(`
    SELECT g.* FROM groups g
    LEFT JOIN group_members gm ON gm.group_id = g.id AND gm.user_id = ?
    WHERE g.id = ? AND (g.teacher_id = ? OR gm.user_id = ?)
  `).get(userId, groupId, userId, userId);
}

router.get('/groups', requireAuth, (req, res) => {
  const groups = req.user.role === 'teacher'
    ? db.prepare('SELECT id, name, join_code, leaderboard_enabled, created_at FROM groups WHERE teacher_id = ? ORDER BY created_at DESC').all(req.user.id)
    : db.prepare(`
      SELECT g.id, g.name, g.leaderboard_enabled, g.created_at
      FROM groups g JOIN group_members gm ON gm.group_id = g.id
      WHERE gm.user_id = ? ORDER BY gm.joined_at DESC
    `).all(req.user.id);
  return res.json(groups.map((group) => ({
    id: group.id,
    name: group.name,
    ...(req.user.role === 'teacher' ? { joinCode: group.join_code } : {}),
    leaderboardEnabled: Boolean(group.leaderboard_enabled),
    createdAt: group.created_at,
  })));
});

router.post('/groups', requireAuth, requireRole('teacher'), (req, res) => {
  const parsed = createGroupSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_GROUP' });
  const id = randomUUID();
  const now = new Date().toISOString();
  let joinCode = createGroupJoinCode();
  while (db.prepare('SELECT 1 FROM groups WHERE join_code = ?').get(joinCode)) joinCode = createGroupJoinCode();
  db.prepare(`
    INSERT INTO groups (id, teacher_id, name, join_code, leaderboard_enabled, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, req.user.id, parsed.data.name, joinCode, Number(parsed.data.leaderboardEnabled), now);
  return res.status(201).json({ id, name: parsed.data.name, joinCode, leaderboardEnabled: parsed.data.leaderboardEnabled });
});

router.post('/groups/join', requireAuth, requireRole('student'), (req, res) => {
  const parsed = joinGroupSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_JOIN_CODE' });
  const group = db.prepare('SELECT id, name FROM groups WHERE join_code = ?').get(parsed.data.joinCode.toUpperCase());
  if (!group) return res.status(404).json({ error: 'GROUP_NOT_FOUND' });
  const join = db.transaction(() => {
    db.prepare('INSERT OR IGNORE INTO group_members (group_id, user_id, joined_at) VALUES (?, ?, ?)')
      .run(group.id, req.user.id, new Date().toISOString());
    const courses = db.prepare(`
      SELECT id FROM courses WHERE group_id = ? AND visibility = 'group' AND published_at IS NOT NULL
        AND status IN ('ready', 'completed')
    `).all(group.id);
    for (const course of courses) enrollCourse(req.user.id, course.id);
  });
  join();
  return res.json({ id: group.id, name: group.name });
});

router.get('/groups/:groupId', requireAuth, (req, res) => {
  const group = groupForMember(req.params.groupId, req.user.id);
  if (!group) return res.status(404).json({ error: 'GROUP_NOT_FOUND' });
  const isTeacher = group.teacher_id === req.user.id;
  const members = isTeacher
    ? db.prepare(`
      SELECT u.id, u.display_name, u.email, gm.joined_at
      FROM group_members gm JOIN users u ON u.id = gm.user_id
      WHERE gm.group_id = ? ORDER BY gm.joined_at
    `).all(group.id)
    : undefined;
  return res.json({
    id: group.id,
    name: group.name,
    joinCode: isTeacher ? group.join_code : undefined,
    leaderboardEnabled: Boolean(group.leaderboard_enabled),
    members,
  });
});

router.patch('/groups/:groupId', requireAuth, requireRole('teacher'), (req, res) => {
  const parsed = updateGroupSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_GROUP' });
  const group = db.prepare('SELECT id FROM groups WHERE id = ? AND teacher_id = ?').get(req.params.groupId, req.user.id);
  if (!group) return res.status(404).json({ error: 'GROUP_NOT_FOUND' });
  const updates = parsed.data;
  if (updates.name !== undefined) db.prepare('UPDATE groups SET name = ? WHERE id = ?').run(updates.name, group.id);
  if (updates.leaderboardEnabled !== undefined) {
    db.prepare('UPDATE groups SET leaderboard_enabled = ? WHERE id = ?').run(Number(updates.leaderboardEnabled), group.id);
  }
  const updated = db.prepare('SELECT id, name, join_code, leaderboard_enabled FROM groups WHERE id = ?').get(group.id);
  return res.json({ id: updated.id, name: updated.name, joinCode: updated.join_code, leaderboardEnabled: Boolean(updated.leaderboard_enabled) });
});

router.get('/groups/:groupId/leaderboard', requireAuth, (req, res) => {
  const group = groupForMember(req.params.groupId, req.user.id);
  if (!group) return res.status(404).json({ error: 'GROUP_NOT_FOUND' });
  if (!group.leaderboard_enabled) return res.status(403).json({ error: 'LEADERBOARD_DISABLED' });
  const rows = db.prepare(`
    SELECT u.display_name, u.total_xp
    FROM group_members gm JOIN users u ON u.id = gm.user_id
    WHERE gm.group_id = ?
    ORDER BY u.total_xp DESC, gm.joined_at ASC
  `).all(group.id);
  return res.json(rows.map((row, index) => ({ rank: index + 1, displayName: row.display_name, totalXp: row.total_xp })));
});

router.get('/groups/:groupId/results', requireAuth, requireRole('teacher'), (req, res) => {
  const group = db.prepare('SELECT id FROM groups WHERE id = ? AND teacher_id = ?').get(req.params.groupId, req.user.id);
  if (!group) return res.status(404).json({ error: 'GROUP_NOT_FOUND' });
  const members = db.prepare(`
    SELECT u.id, u.display_name, u.email
    FROM group_members gm JOIN users u ON u.id = gm.user_id
    WHERE gm.group_id = ? ORDER BY gm.joined_at
  `).all(group.id);
  const courses = db.prepare(`
    SELECT id, title FROM courses
    WHERE group_id = ? AND visibility = 'group' AND published_at IS NOT NULL
    ORDER BY created_at DESC
  `).all(group.id);
  const courseResults = courses.map((course) => {
    const topics = db.prepare('SELECT id, title, deadline_at FROM topics WHERE course_id = ? ORDER BY ordinal').all(course.id);
    const students = members.map((member) => {
      const progress = db.prepare(`
        SELECT COUNT(*) AS total,
          SUM(CASE WHEN tp.status = 'completed' THEN 1 ELSE 0 END) AS completed
        FROM topics t
        LEFT JOIN topic_progress tp ON tp.topic_id = t.id AND tp.user_id = ?
        WHERE t.course_id = ?
      `).get(member.id, course.id);
      const average = db.prepare(`
        SELECT AVG(a.correct_count) AS score
        FROM quiz_attempts a
        JOIN missions m ON m.id = a.mission_id
        JOIN topics t ON t.id = m.topic_id
        WHERE a.user_id = ? AND t.course_id = ?
      `).get(member.id, course.id).score;
      const xp = db.prepare(`
        SELECT COALESCE(SUM(e.amount), 0) AS total
        FROM xp_events e
        JOIN missions m ON m.id = e.mission_id
        JOIN topics t ON t.id = m.topic_id
        WHERE e.user_id = ? AND t.course_id = ?
      `).get(member.id, course.id).total;
      const topicStates = db.prepare(`
        SELECT t.id, t.title, t.deadline_at, COALESCE(tp.status, 'locked') AS status
        FROM topics t LEFT JOIN topic_progress tp ON tp.topic_id = t.id AND tp.user_id = ?
        WHERE t.course_id = ? ORDER BY t.ordinal
      `).all(member.id, course.id);
      return {
        userId: member.id,
        displayName: member.display_name,
        email: member.email,
        completedMissions: progress.completed || 0,
        totalMissions: progress.total,
        progressPercent: progress.total ? Math.round((progress.completed || 0) * 100 / progress.total) : 0,
        averageQuizScore: average === null ? null : Number(average.toFixed(2)),
        xpEarned: xp,
        topics: topicStates,
      };
    });
    const weakestTopics = db.prepare(`
      SELECT t.id, t.title, AVG(a.correct_count) AS averageScore, COUNT(a.id) AS attempts
      FROM topics t
      LEFT JOIN missions m ON m.topic_id = t.id
      LEFT JOIN quiz_attempts a ON a.mission_id = m.id
        AND a.user_id IN (SELECT user_id FROM group_members WHERE group_id = ?)
      WHERE t.course_id = ?
      GROUP BY t.id
      ORDER BY averageScore ASC, attempts DESC, t.ordinal
    `).all(group.id, course.id).map((topic) => ({
      id: topic.id,
      title: topic.title,
      averageScore: topic.averageScore === null ? null : Number(topic.averageScore.toFixed(2)),
      attempts: topic.attempts,
    }));
    const averageXp = students.length
      ? Math.round(students.reduce((total, student) => total + student.xpEarned, 0) / students.length)
      : 0;
    return { id: course.id, title: course.title, averageXp, students, weakestTopics };
  });
  return res.json({ groupId: group.id, courses: courseResults });
});

export default router;
