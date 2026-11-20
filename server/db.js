import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
const databasePath = path.resolve(process.env.DB_PATH || path.join(serverDirectory, 'data', 'semester-quest.sqlite3'));
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

export const db = new Database(databasePath);
db.pragma('foreign_keys = ON');
db.exec(fs.readFileSync(path.join(serverDirectory, 'db', 'schema.sql'), 'utf8'));

export function getOrCreateUser(userId) {
  db.prepare('INSERT OR IGNORE INTO users (id, created_at) VALUES (?, ?)').run(userId, new Date().toISOString());
  return db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
}
