import express from 'express';
import { z } from 'zod';
import { db } from '../db.js';
import { requireAuth } from '../auth.js';
import { analyzeOutline, mergeOutlines } from '../services/outline-generator.js';
import { enqueueMaterial } from '../services/material-queue.js';
import { removeStoredMaterial, USER_QUOTA_BYTES } from '../services/tus-upload.js';
import { legacyMaterialErrorStage, materialErrorSummary } from '../services/material-errors.js';

const router = express.Router();
router.use(requireAuth);

function materialByOwner(fileId, userId) {
  return db.prepare('SELECT * FROM material_files WHERE id=? AND user_id=?').get(fileId, userId);
}

function publicMaterial(file) {
  return {
    id: file.id,
    name: file.name,
    size: file.size,
    type: file.type,
    status: file.status,
    isSyllabus: Boolean(file.is_syllabus),
    error: file.status === 'error'
      ? materialErrorSummary(file.error_code, file.error_stage || legacyMaterialErrorStage(file.error_message), file.error_message)
      : '',
    errorStage: file.status === 'error'
      ? file.error_stage || legacyMaterialErrorStage(file.error_message)
      : '',
    createdAt: file.created_at,
    updatedAt: file.updated_at,
    courseId: file.course_id,
    topicId: file.topic_id,
    courseTitle: file.course_title || null,
    topicTitle: file.topic_title || null,
  };
}

router.get('/materials', (req, res) => {
  const rows = db.prepare(`
    SELECT f.*, c.title AS course_title, t.title AS topic_title
    FROM material_files f
    LEFT JOIN courses c ON c.id=f.course_id
    LEFT JOIN topics t ON t.id=f.topic_id
    WHERE f.user_id=?
    ORDER BY f.created_at DESC
  `).all(req.userId);
  const used = rows.filter((file) => file.status !== 'error').reduce((total, file) => total + file.size, 0);
  return res.json({
    files: rows.map(publicMaterial),
    storage: { usedBytes: used, quotaBytes: USER_QUOTA_BYTES },
  });
});

router.delete('/materials/:fileId', async (req, res, next) => {
  const file = materialByOwner(req.params.fileId, req.userId);
  if (!file) return res.status(404).json({ error: 'MATERIAL_NOT_FOUND' });
  if (file.status === 'processing') return res.status(409).json({ error: 'MATERIAL_PROCESSING_CANNOT_DELETE' });
  try {
    await removeStoredMaterial(file);
    db.prepare('DELETE FROM material_files WHERE id=? AND user_id=?').run(file.id, req.userId);
    return res.json({ deleted: true });
  } catch (error) {
    return next(error);
  }
});

router.post('/materials/:fileId/reprocess', (req, res) => {
  const file = materialByOwner(req.params.fileId, req.userId);
  if (!file) return res.status(404).json({ error: 'MATERIAL_NOT_FOUND' });
  if (file.status === 'uploading') return res.status(409).json({ error: 'UPLOAD_NOT_FINISHED' });
  const now = new Date().toISOString();
  db.transaction(() => {
    db.prepare('DELETE FROM material_chunks WHERE file_id=?').run(file.id);
    db.prepare('UPDATE material_files SET status=?, error_message=NULL, error_code=NULL, error_stage=NULL, updated_at=? WHERE id=?')
      .run('uploaded', now, file.id);
    db.prepare(`
      INSERT INTO material_jobs (id, file_id, status, attempts, error_message, created_at, updated_at)
      VALUES (?, ?, 'queued', 0, NULL, ?, ?)
      ON CONFLICT(file_id) DO UPDATE SET status='queued', error_message=NULL, updated_at=excluded.updated_at
    `).run(file.id, file.id, now, now);
  })();
  enqueueMaterial(file.id);
  return res.status(202).json({ id: file.id, status: 'uploaded' });
});

const assignSchema = z.object({ topicId: z.string().min(1).nullable() }).strict();
router.patch('/materials/:fileId/assign', (req, res) => {
  const parsed = assignSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_MATERIAL_ASSIGNMENT' });
  const file = materialByOwner(req.params.fileId, req.userId);
  if (!file) return res.status(404).json({ error: 'MATERIAL_NOT_FOUND' });
  let courseId = null;
  if (parsed.data.topicId) {
    const topic = db.prepare(`
      SELECT t.id, c.id AS course_id
      FROM topics t JOIN courses c ON c.id=t.course_id
      WHERE t.id=? AND (c.user_id=? OR EXISTS (
        SELECT 1 FROM course_enrollments e WHERE e.course_id=c.id AND e.user_id=?
      ))
    `).get(parsed.data.topicId, req.userId, req.userId);
    if (!topic) return res.status(404).json({ error: 'TOPIC_NOT_FOUND' });
    courseId = topic.course_id;
  }
  db.prepare('UPDATE material_files SET topic_id=?, course_id=?, updated_at=? WHERE id=?')
    .run(parsed.data.topicId, courseId, new Date().toISOString(), file.id);
  return res.json({ id: file.id, topicId: parsed.data.topicId, courseId });
});

const analyzeSyllabusSchema = z.object({ fileId: z.string().min(1) }).strict();
router.post('/analyze-syllabus', async (req, res, next) => {
  const parsed = analyzeSyllabusSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'INVALID_SYLLABUS_REQUEST' });
  const file = materialByOwner(parsed.data.fileId, req.userId);
  if (!file || !file.is_syllabus) return res.status(404).json({ error: 'SYLLABUS_FILE_NOT_FOUND' });
  if (file.status !== 'ready') return res.status(409).json({ error: 'SYLLABUS_NOT_READY' });

  try {
    const count = db.prepare('SELECT COUNT(*) AS count FROM material_chunks WHERE file_id=?').get(file.id).count;
    if (!count) return res.status(422).json({ error: 'SYLLABUS_HAS_NO_TEXT' });
    const batchSize = 32;
    let fragments = [];
    for (let offset = 0; offset < count; offset += batchSize) {
      const chunks = db.prepare(`
        SELECT chunk_index, content FROM material_chunks
        WHERE file_id=? ORDER BY chunk_index LIMIT ? OFFSET ?
      `).all(file.id, batchSize, offset);
      const pages = chunks.map((chunk) => ({ number: chunk.chunk_index + 1, text: chunk.content }));
      fragments.push(await analyzeOutline(pages, { chunkChars: 12000 }));
      if (fragments.length >= 10) fragments = [await mergeOutlines(fragments)];
    }
    let outline;
    while (fragments.length > 1) {
      const merged = [];
      for (let index = 0; index < fragments.length; index += 10) {
        const group = fragments.slice(index, index + 10);
        merged.push(group.length === 1 ? group[0] : await mergeOutlines(group));
      }
      fragments = merged;
    }
    outline = fragments[0];
    return res.json({ fileId: file.id, outline });
  } catch (error) {
    return next(error);
  }
});

export default router;
