-- Two-stage teacher pipeline: keep the analyzed outline and per-page source so a
-- teacher can confirm/edit the outline before missions are generated, and so every
-- generated item can cite its source page and quote.
--
-- The "awaiting confirmation" state is represented by progress_step =
-- 'awaiting_confirmation' plus a populated outline_json (status stays 'processing'),
-- so no CHECK constraint change / table recreation is needed.

ALTER TABLE documents
  ADD COLUMN outline_json TEXT NOT NULL DEFAULT 'null';
ALTER TABLE documents
  ADD COLUMN pages_json TEXT;

ALTER TABLE courses
  ADD COLUMN language TEXT;
ALTER TABLE courses
  ADD COLUMN deadline_at TEXT;

ALTER TABLE topics
  ADD COLUMN key_concepts_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE topics
  ADD COLUMN definitions_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE topics
  ADD COLUMN source_pages_json TEXT NOT NULL DEFAULT '[]';
ALTER TABLE topics
  ADD COLUMN difficulty TEXT NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard'));
ALTER TABLE topics
  ADD COLUMN source_quote TEXT;
ALTER TABLE topics
  ADD COLUMN source_page INTEGER;
ALTER TABLE topics
  ADD COLUMN flagged INTEGER NOT NULL DEFAULT 0 CHECK (flagged IN (0, 1));

CREATE INDEX idx_documents_owner_status ON documents(user_id, status);
