ALTER TABLE topics ADD COLUMN generated_from_title INTEGER NOT NULL DEFAULT 0 CHECK (generated_from_title IN (0, 1));
