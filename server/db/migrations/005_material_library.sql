CREATE TABLE material_files (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  size INTEGER NOT NULL CHECK (size >= 0),
  type TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('uploading', 'uploaded', 'processing', 'ready', 'error')),
  is_syllabus INTEGER NOT NULL DEFAULT 0 CHECK (is_syllabus IN (0, 1)),
  course_id TEXT REFERENCES courses(id) ON DELETE SET NULL,
  topic_id TEXT REFERENCES topics(id) ON DELETE SET NULL,
  storage_path TEXT NOT NULL,
  error_message TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE material_jobs (
  id TEXT PRIMARY KEY,
  file_id TEXT NOT NULL UNIQUE REFERENCES material_files(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('queued', 'processing', 'done', 'failed')),
  attempts INTEGER NOT NULL DEFAULT 0,
  error_message TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE material_chunks (
  id TEXT PRIMARY KEY,
  file_id TEXT NOT NULL REFERENCES material_files(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  chunk_index INTEGER NOT NULL,
  content TEXT NOT NULL,
  embedding_json TEXT,
  source_ref TEXT,
  created_at TEXT NOT NULL,
  UNIQUE (file_id, chunk_index)
);

CREATE INDEX idx_material_files_owner_created ON material_files(user_id, created_at DESC);
CREATE INDEX idx_material_files_owner_status ON material_files(user_id, status);
CREATE INDEX idx_material_chunks_owner_file ON material_chunks(user_id, file_id, chunk_index);
CREATE INDEX idx_material_jobs_status_created ON material_jobs(status, created_at);

ALTER TABLE ai_questions ADD COLUMN source_json TEXT;
