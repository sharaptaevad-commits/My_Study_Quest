ALTER TABLE material_files ADD COLUMN error_code TEXT;
ALTER TABLE material_files ADD COLUMN error_stage TEXT;

UPDATE material_files
SET error_code = 'EMBEDDING_RATE_LIMIT_OR_QUOTA',
    error_stage = 'embedding',
    error_message = 'embedding [EMBEDDING_RATE_LIMIT_OR_QUOTA]: Embedding қызметі HTTP 429 қайтарды; бастапқы provider коды сақталмаған.'
WHERE status = 'error'
  AND error_code IS NULL
  AND error_message LIKE '%Embedding қызметі қатесі (429)%';

UPDATE material_jobs
SET error_message = 'embedding [EMBEDDING_RATE_LIMIT_OR_QUOTA]: Embedding қызметі HTTP 429 қайтарды; бастапқы provider коды сақталмаған.'
WHERE status = 'failed'
  AND error_message LIKE '%Embedding қызметі қатесі (429)%';
