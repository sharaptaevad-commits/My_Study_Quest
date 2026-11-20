import 'dotenv/config';
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { db, getOrCreateUser } from './db.js';
import documentRoutes from './routes/documents.js';
import gamificationRoutes from './routes/gamification.js';

const app = express();
const port = Number.parseInt(process.env.PORT || '3000', 10);
const sessionSecret = process.env.SESSION_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'semester-quest-local-development-secret');
if (!sessionSecret) throw new Error('SESSION_SECRET must be set in production.');

function signUserId(userId) {
  return createHmac('sha256', sessionSecret).update(userId).digest('base64url');
}

function getCookieValue(header, name) {
  const pair = header.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return pair ? pair.slice(name.length + 1) : '';
}

function userIdentity(req, res, next) {
  const cookie = getCookieValue(req.headers.cookie || '', 'sq_user');
  const [userId, signature] = cookie.split('.');
  let valid = false;
  if (userId && signature) {
    const expected = Buffer.from(signUserId(userId));
    const received = Buffer.from(signature);
    valid = expected.length === received.length && timingSafeEqual(expected, received);
  }

  req.userId = valid ? userId : randomUUID();
  getOrCreateUser(req.userId);
  if (!valid) {
    const value = `${req.userId}.${signUserId(req.userId)}`;
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    res.setHeader('Set-Cookie', `sq_user=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=34560000${secure}`);
  }
  next();
}

app.use(userIdentity);
app.use('/api', express.json({ limit: '100kb' }));
app.use('/api', documentRoutes);
app.use('/api', gamificationRoutes);
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api', (_req, res) => res.status(404).json({ error: 'API_ROUTE_NOT_FOUND' }));

app.use((error, _req, res, _next) => {
  if (error instanceof Error && error.name === 'MulterError' && error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'FILE_TOO_LARGE' });
  }
  const status = Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) console.error('API request failed.', error);
  return res.status(status).json({ error: error.code || 'INTERNAL_ERROR' });
});

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
app.get(['/', '/index.html'], (_req, res) => res.sendFile(path.join(rootDirectory, 'index.html')));
app.get(['/styles.css', '/script.js', '/knowledge-tree.html'], (req, res) => {
  res.sendFile(path.join(rootDirectory, path.basename(req.path)));
});

const server = app.listen(port, () => {
  console.log(`Semester Quest is available at http://localhost:${port}`);
});

function closeServer() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on('SIGINT', closeServer);
process.on('SIGTERM', closeServer);
