CREATE TABLE ai_drafts (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('test', 'task', 'personal')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  language TEXT NOT NULL DEFAULT 'kk',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  student_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  published_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE ai_questions (
  id TEXT PRIMARY KEY,
  draft_id TEXT NOT NULL REFERENCES ai_drafts(id) ON DELETE CASCADE,
  ordinal INTEGER NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('single_choice', 'multi_choice', 'code_output', 'short_answer', 'practical')),
  subtopic TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  question TEXT NOT NULL,
  code TEXT,
  options_json TEXT,
  correct_json TEXT,
  accepted_answers_json TEXT,
  rubric_json TEXT,
  max_points INTEGER,
  explanation TEXT NOT NULL,
  topic TEXT NOT NULL,
  UNIQUE (draft_id, ordinal)
);

CREATE TABLE ai_tests (
  id TEXT PRIMARY KEY,
  draft_id TEXT NOT NULL UNIQUE REFERENCES ai_drafts(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  published_at TEXT NOT NULL
);

CREATE TABLE ai_attempts (
  id TEXT PRIMARY KEY,
  test_id TEXT NOT NULL REFERENCES ai_tests(id) ON DELETE CASCADE,
  student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  answers_json TEXT NOT NULL,
  results_json TEXT NOT NULL,
  correct_count INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  xp_awarded INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('submitted', 'pending_review')),
  submitted_at TEXT NOT NULL
);

CREATE INDEX idx_ai_drafts_teacher_topic ON ai_drafts(teacher_id, topic_id, status);
CREATE INDEX idx_ai_attempts_student_test ON ai_attempts(student_id, test_id, submitted_at DESC);
