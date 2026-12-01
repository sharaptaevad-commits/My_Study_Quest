import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { attachSessionUser } from './auth.js';
import authRoutes from './routes/auth.js';
import documentRoutes from './routes/documents.js';
import gamificationRoutes from './routes/gamification.js';
import groupRoutes from './routes/groups.js';
import aiGeneratorRoutes from './routes/ai-generator.js';

const app = express();
const port = Number.parseInt(process.env.PORT || '3000', 10);
app.use('/api', express.json({ limit: '100kb' }));
app.use('/api', attachSessionUser);
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api', authRoutes);
app.use('/api', documentRoutes);
app.use('/api', gamificationRoutes);
app.use('/api', groupRoutes);
app.use('/api', aiGeneratorRoutes);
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

export { app };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = app.listen(port, () => {
    console.log(`Semester Quest is available at http://localhost:${port}`);
  });
  function closeServer() {
    server.close(() => process.exit(0));
  }
  process.on('SIGINT', closeServer);
  process.on('SIGTERM', closeServer);
}
