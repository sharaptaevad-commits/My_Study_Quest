import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const legacyDatabasePath = path.join(serverDirectory, 'data', 'semester-quest.sqlite3');
const preferredDatabasePath = path.join(serverDirectory, 'data', 'mystudyquest.sqlite3');
const databasePath = path.resolve(process.env.DB_PATH || preferredDatabasePath);
fs.mkdirSync(path.dirname(databasePath), { recursive: true });
if (!process.env.DB_PATH && !fs.existsSync(databasePath) && fs.existsSync(legacyDatabasePath)) {
  fs.renameSync(legacyDatabasePath, databasePath);
}

export const db = new Database(databasePath);
db.pragma('foreign_keys = ON');
db.exec(fs.readFileSync(path.join(serverDirectory, 'db', 'schema.sql'), 'utf8'));

const migrationsDirectory = path.join(serverDirectory, 'db', 'migrations');
db.exec(`
  CREATE TABLE IF NOT EXISTS schema_migrations (
    filename TEXT PRIMARY KEY,
    applied_at TEXT NOT NULL
  )
`);
for (const filename of fs.readdirSync(migrationsDirectory).filter((entry) => entry.endsWith('.sql')).sort()) {
  const applied = db.prepare('SELECT 1 FROM schema_migrations WHERE filename = ?').get(filename);
  if (applied) continue;
  const migration = fs.readFileSync(path.join(migrationsDirectory, filename), 'utf8');
  db.transaction(() => {
    db.exec(migration);
    db.prepare('INSERT INTO schema_migrations (filename, applied_at) VALUES (?, ?)')
      .run(filename, new Date().toISOString());
  })();
}

export function getOrCreateUser(userId) {
  db.prepare('INSERT OR IGNORE INTO users (id, created_at) VALUES (?, ?)').run(userId, new Date().toISOString());
  return db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
}
