import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { db } from './db.js';

const SESSION_COOKIE = 'ms_session';
const LEGACY_COOKIE = 'ms_user';
const OLD_SESSION_COOKIE = 'sq_session';
const OLD_LEGACY_COOKIE = 'sq_user';
const SESSION_SECRET = process.env.SESSION_SECRET
  || (process.env.NODE_ENV === 'production' ? '' : 'mystudyquest-local-development-secret');
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

if (!SESSION_SECRET) throw new Error('SESSION_SECRET must be set in production.');

function cookieValue(header, name) {
  const pair = header.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return pair ? pair.slice(name.length + 1) : '';
}

function equalText(left, right) {
  const first = Buffer.from(left);
  const second = Buffer.from(right);
  return first.length === second.length && timingSafeEqual(first, second);
}

function signedLegacyUserId(cookieHeader) {
  const legacyCookie = cookieValue(cookieHeader, LEGACY_COOKIE) || cookieValue(cookieHeader, OLD_LEGACY_COOKIE);
  const [userId, signature] = legacyCookie.split('.');
  if (!userId || !signature) return null;
  const expected = createHmac('sha256', SESSION_SECRET).update(userId).digest('base64url');
  return equalText(expected, signature) ? userId : null;
}

export function hashSessionToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

export function attachSessionUser(req, _res, next) {
  const cookieHeader = req.headers.cookie || '';
  const token = cookieValue(cookieHeader, SESSION_COOKIE) || cookieValue(cookieHeader, OLD_SESSION_COOKIE);
  if (token) {
    const session = db.prepare(`
      SELECT u.id, u.email, u.display_name, u.role, u.total_xp, u.level, u.streak_days, s.expires_at
      FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ?
    `).get(hashSessionToken(token));
    if (session && session.expires_at > new Date().toISOString()) {
      req.user = session;
      req.userId = session.id;
    } else {
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(token));
    }
  }
  if (!req.user) req.legacyUserId = signedLegacyUserId(cookieHeader);
  next();
}

export function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'AUTHENTICATION_REQUIRED' });
  return next();
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'AUTHENTICATION_REQUIRED' });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'FORBIDDEN' });
    return next();
  };
}

export function createSession(userId) {
  const token = randomBytes(32).toString('base64url');
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_TTL_SECONDS * 1000).toISOString();
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .run(hashSessionToken(token), userId, expiresAt, now.toISOString());
  return token;
}

export function setSessionCookie(res, token) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secure}`);
}

export function clearSessionCookie(res) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', [
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`,
    `${OLD_SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`,
  ]);
}
