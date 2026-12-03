import { db } from '../db.js';
import { processMaterial } from './material-processor.js';
import { logMaterialError } from './material-errors.js';

let running = false;
let scheduled = false;

export function enqueueMaterial(fileId) {
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO material_jobs (id, file_id, status, attempts, created_at, updated_at)
    VALUES (?, ?, 'queued', 0, ?, ?)
    ON CONFLICT(file_id) DO UPDATE SET status='queued', error_message=NULL, updated_at=excluded.updated_at
  `).run(fileId, fileId, now, now);
  scheduleQueue();
}

function scheduleQueue() {
  if (scheduled || running) return;
  scheduled = true;
  setImmediate(() => {
    scheduled = false;
    void drainQueue();
  });
}

async function drainQueue() {
  if (running) return;
  running = true;
  try {
    while (true) {
      const job = db.prepare(`
        SELECT j.id AS job_id, j.file_id, f.*
        FROM material_jobs j JOIN material_files f ON f.id = j.file_id
        WHERE j.status = 'queued'
        ORDER BY j.created_at
        LIMIT 1
      `).get();
      if (!job) break;
      const now = new Date().toISOString();
      const claim = db.prepare(`
        UPDATE material_jobs SET status='processing', attempts=attempts+1, updated_at=?
        WHERE id=? AND status='queued'
      `).run(now, job.job_id);
      if (!claim.changes) continue;
      db.prepare('UPDATE material_files SET status=?, error_message=NULL, error_code=NULL, error_stage=NULL, updated_at=? WHERE id=?')
        .run('processing', now, job.file_id);
      let stage = 'text_extraction';
      try {
        await processMaterial(job, (currentStage) => { stage = currentStage; });
        const finishedAt = new Date().toISOString();
        db.transaction(() => {
          db.prepare('UPDATE material_jobs SET status=?, error_message=NULL, updated_at=? WHERE id=?')
            .run('done', finishedAt, job.job_id);
          db.prepare('UPDATE material_files SET status=?, error_message=NULL, error_code=NULL, error_stage=NULL, updated_at=? WHERE id=?')
            .run('ready', finishedAt, job.file_id);
        })();
      } catch (error) {
        const details = logMaterialError(job.file_id, stage, error);
        const diagnostic = `${stage} [${details.code}]: ${details.message}`;
        const failedAt = new Date().toISOString();
        db.transaction(() => {
          db.prepare('UPDATE material_jobs SET status=?, error_message=?, updated_at=? WHERE id=?')
            .run('failed', diagnostic, failedAt, job.job_id);
          db.prepare('UPDATE material_files SET status=?, error_message=?, error_code=?, error_stage=?, updated_at=? WHERE id=?')
            .run('error', diagnostic, details.code, stage, failedAt, job.file_id);
        })();
      }
    }
  } finally {
    running = false;
    if (db.prepare("SELECT 1 FROM material_jobs WHERE status='queued' LIMIT 1").get()) scheduleQueue();
  }
}

export function startMaterialQueue() {
  const now = new Date().toISOString();
  db.prepare("UPDATE material_jobs SET status='queued', updated_at=? WHERE status='processing'").run(now);
  db.prepare(`
    UPDATE material_files SET status='uploaded', updated_at=?
    WHERE status='processing' AND id IN (SELECT file_id FROM material_jobs WHERE status='queued')
  `).run(now);
  scheduleQueue();
}
