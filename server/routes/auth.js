import { randomUUID, scrypt as scryptCallback, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import express from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { clearSessionCookie, createSession, hashSessionToken, setSessionCookie } from '../auth.js';

const router = express.Router();
const scrypt = promisify(scryptCallback);
const registrationSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
  displayName: z.string().trim().min(2).max(60),
  role: z.enum(['student', 'teacher']).default('student'),
  teacherInviteCode: z.string().max(200).optional(),
}).strict();
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
}).strict();

async function passwordHash(password) {
  const salt = randomBytes(16);
  const derived = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('hex')}$${derived.toString('hex')}`;
}

async function passwordMatches(password, storedHash) {
  const [algorithm, saltHex, hashHex] = String(storedHash || '').split('$');
  if (algorithm !== 'scrypt' || !/^[a-f0-9]{32}$/i.test(saltHex) || !/^[a-f0-9]{128}$/i.test(hashHex)) return false;
  const derived = await scrypt(password, Buffer.from(saltHex, 'hex'), 64);
  const expected = Buffer.from(hashHex, 'hex');
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

function inviteCodeMatches(received, expected) {
  if (!expected || typeof received !== 'string') return false;
  const first = Buffer.from(received);
  const second = Buffer.from(expected);
  return first.length === second.length && timingSafeEqual(first, second);
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    displayName: user.display_name,
    role: user.role,
    totalXp: user.total_xp,
    level: user.level,
  };
}

router.get('/auth/me', (req, res) => {
  return res.json({ user: req.user ? publicUser(req.user) : null });
});

router.post('/auth/register', async (req, res, next) => {
  const parsed = registrationSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_REGISTRATION' });
  const { email, password, displayName, role, teacherInviteCode } = parsed.data;
  if (role === 'teacher' && !process.env.TEACHER_INVITE_CODE) {
    return res.status(403).json({ error: 'TEACHER_REGISTRATION_DISABLED' });
  }
  if (role === 'teacher' && !inviteCodeMatches(teacherInviteCode, process.env.TEACHER_INVITE_CODE)) {
    return res.status(403).json({ error: 'INVALID_TEACHER_INVITE_CODE' });
  }
  if (db.prepare('SELECT 1 FROM users WHERE email = ? COLLATE NOCASE').get(email)) {
    return res.status(409).json({ error: 'EMAIL_ALREADY_REGISTERED' });
  }

  try {
    const encodedPassword = await passwordHash(password);
    const now = new Date().toISOString();
    const legacyUser = req.legacyUserId
      ? db.prepare('SELECT id, email FROM users WHERE id = ?').get(req.legacyUserId)
      : null;
    const userId = legacyUser && !legacyUser.email ? legacyUser.id : randomUUID();
    const register = db.transaction(() => {
      if (legacyUser && !legacyUser.email) {
        db.prepare('UPDATE users SET email = ?, password_hash = ?, display_name = ?, role = ? WHERE id = ?')
          .run(email, encodedPassword, displayName, role, userId);
      } else {
        db.prepare(`
          INSERT INTO users (id, email, password_hash, display_name, role, created_at)
          VALUES (?, ?, ?, ?, ?, ?)
        `).run(userId, email, encodedPassword, displayName, role, now);
      }
      const token = createSession(userId);
      return { user: db.prepare('SELECT * FROM users WHERE id = ?').get(userId), token };
    });
    const result = register();
    setSessionCookie(res, result.token);
    return res.status(201).json({ user: publicUser(result.user) });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'EMAIL_ALREADY_REGISTERED' });
    return next(error);
  }
});

router.post('/auth/login', async (req, res, next) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_CREDENTIALS' });
  try {
    const user = db.prepare('SELECT * FROM users WHERE email = ? COLLATE NOCASE').get(parsed.data.email);
    if (!user || !await passwordMatches(parsed.data.password, user.password_hash)) {
      return res.status(401).json({ error: 'INVALID_CREDENTIALS' });
    }
    const token = createSession(user.id);
    setSessionCookie(res, token);
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.post('/auth/logout', (req, res) => {
  const cookies = (req.headers.cookie || '').split(';').map((part) => part.trim());
  const token = cookies
    .find((part) => part.startsWith('ms_session=') || part.startsWith('sq_session='))
    ?.split('=').slice(1).join('=');
  if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
  clearSessionCookie(res);
  return res.json({ ok: true });
});

export default router;
