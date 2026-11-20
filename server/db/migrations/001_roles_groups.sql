CREATE TABLE groups (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  join_code TEXT NOT NULL UNIQUE,
  leaderboard_enabled INTEGER NOT NULL DEFAULT 0 CHECK (leaderboard_enabled IN (0, 1)),
  created_at TEXT NOT NULL
);

ALTER TABLE users ADD COLUMN email TEXT;
ALTER TABLE users ADD COLUMN password_hash TEXT;
ALTER TABLE users ADD COLUMN display_name TEXT;
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('teacher', 'student'));
CREATE UNIQUE INDEX users_email_unique ON users(email COLLATE NOCASE) WHERE email IS NOT NULL;

ALTER TABLE documents ADD COLUMN mode TEXT NOT NULL DEFAULT 'material' CHECK (mode IN ('material', 'syllabus'));
ALTER TABLE courses ADD COLUMN visibility TEXT NOT NULL DEFAULT 'personal' CHECK (visibility IN ('personal', 'group'));
ALTER TABLE courses ADD COLUMN group_id TEXT REFERENCES groups(id) ON DELETE CASCADE;
ALTER TABLE courses ADD COLUMN published_at TEXT;
ALTER TABLE courses ADD COLUMN syllabus_weeks_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE topics ADD COLUMN week_label TEXT;
ALTER TABLE topics ADD COLUMN deadline_at TEXT;

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE group_members (
  group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TEXT NOT NULL,
  PRIMARY KEY (group_id, user_id)
);

CREATE TABLE course_enrollments (
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TEXT NOT NULL,
  PRIMARY KEY (course_id, user_id)
);

CREATE TABLE topic_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'locked' CHECK (status IN ('locked', 'available', 'completed')),
  completed_at TEXT,
  PRIMARY KEY (user_id, topic_id)
);

INSERT INTO course_enrollments (course_id, user_id, joined_at)
SELECT id, user_id, created_at FROM courses WHERE status IN ('ready', 'completed');

INSERT INTO topic_progress (user_id, topic_id, status, completed_at)
SELECT c.user_id, t.id, t.status, NULL
FROM topics t
JOIN courses c ON c.id = t.course_id
WHERE c.status IN ('ready', 'completed');

CREATE INDEX idx_groups_teacher ON groups(teacher_id, created_at DESC);
CREATE INDEX idx_group_members_user ON group_members(user_id, joined_at DESC);
CREATE INDEX idx_sessions_user_expiry ON sessions(user_id, expires_at);
CREATE INDEX idx_enrollments_user ON course_enrollments(user_id, joined_at DESC);
CREATE INDEX idx_topic_progress_topic ON topic_progress(topic_id, status);
