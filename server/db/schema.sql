PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  total_xp INTEGER NOT NULL DEFAULT 0 CHECK (total_xp >= 0),
  level INTEGER NOT NULL DEFAULT 1 CHECK (level >= 1),
  streak_days INTEGER NOT NULL DEFAULT 0 CHECK (streak_days >= 0),
  last_mission_date TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size INTEGER NOT NULL CHECK (file_size > 0),
  file_data BLOB NOT NULL,
  extracted_text TEXT,
  status TEXT NOT NULL CHECK (status IN ('processing', 'ready', 'failed')),
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  progress_step TEXT NOT NULL DEFAULT 'reading',
  error_code TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  document_id TEXT NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('draft', 'ready', 'completed')),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS topics (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  ordinal INTEGER NOT NULL,
  title TEXT NOT NULL,
  source_text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'locked' CHECK (status IN ('locked', 'available', 'completed')),
  UNIQUE (course_id, ordinal)
);

CREATE TABLE IF NOT EXISTS missions (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL UNIQUE REFERENCES topics(id) ON DELETE CASCADE,
  summary TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  flashcards_json TEXT NOT NULL,
  quiz_json TEXT NOT NULL,
  tasks_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mission_id TEXT NOT NULL REFERENCES missions(id) ON DELETE CASCADE,
  answers_json TEXT NOT NULL,
  correct_count INTEGER NOT NULL CHECK (correct_count BETWEEN 0 AND 5),
  first_try INTEGER NOT NULL CHECK (first_try IN (0, 1)),
  submitted_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS xp_events (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mission_id TEXT REFERENCES missions(id) ON DELETE SET NULL,
  event_key TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK (amount >= 0),
  created_at TEXT NOT NULL,
  UNIQUE (user_id, event_key)
);

CREATE TABLE IF NOT EXISTS achievements (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_key TEXT NOT NULL,
  unlocked_at TEXT NOT NULL,
  PRIMARY KEY (user_id, achievement_key)
);

CREATE TABLE IF NOT EXISTS review_queue (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mission_id TEXT NOT NULL REFERENCES missions(id) ON DELETE CASCADE,
  question_index INTEGER NOT NULL CHECK (question_index BETWEEN 0 AND 4),
  due_at TEXT NOT NULL,
  interval_index INTEGER NOT NULL DEFAULT 0 CHECK (interval_index BETWEEN 0 AND 2),
  completed_at TEXT,
  UNIQUE (user_id, mission_id, question_index)
);

CREATE TABLE IF NOT EXISTS daily_activity (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_date TEXT NOT NULL,
  completed_missions INTEGER NOT NULL DEFAULT 0 CHECK (completed_missions >= 0),
  PRIMARY KEY (user_id, activity_date)
);

CREATE INDEX IF NOT EXISTS idx_documents_owner_created ON documents(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_courses_owner_status ON courses(user_id, status);
CREATE INDEX IF NOT EXISTS idx_topics_course_ordinal ON topics(course_id, ordinal);
CREATE INDEX IF NOT EXISTS idx_attempts_user_mission ON quiz_attempts(user_id, mission_id, submitted_at);
CREATE INDEX IF NOT EXISTS idx_reviews_user_due ON review_queue(user_id, due_at, completed_at);
