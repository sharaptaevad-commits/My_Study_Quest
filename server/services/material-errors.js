function safeCode(error) {
  const code = error?.code;
  const apiKey = process.env.LLM_API_KEY;
  if (apiKey && typeof code === 'string' && code.includes(apiKey)) return 'MATERIAL_PROCESSING_FAILED';
  return typeof code === 'string' && /^[a-z0-9_-]{1,80}$/i.test(code)
    ? code
    : 'MATERIAL_PROCESSING_FAILED';
}

export function materialErrorDetails(error) {
  let message = error instanceof Error ? error.message : String(error || 'Материалды өңдеу сәтсіз аяқталды.');
  const apiKey = process.env.LLM_API_KEY;
  if (apiKey) message = message.split(apiKey).join('[REDACTED]');
  return { code: safeCode(error), message: message.slice(0, 2000) };
}

export function logMaterialError(fileId, stage, error) {
  const details = materialErrorDetails(error);
  console.error('Material processing failed.', {
    fileId,
    stage,
    code: details.code,
    message: details.message,
  });
  return details;
}

export function materialErrorSummary(code, stage, message = '') {
  const summaries = {
    EMBEDDING_NOT_CONFIGURED: 'ИИ кілті жоқ',
    LLM_NOT_CONFIGURED: 'ИИ кілті жоқ',
    EMBEDDING_INSUFFICIENT_QUOTA: 'OpenAI балансы жеткіліксіз',
    EMBEDDING_RATE_LIMIT: 'ИИ сұрау шегі асып кетті',
    EMBEDDING_RATE_LIMIT_OR_QUOTA: 'ИИ қызметінің 429 қатесі',
    EMBEDDING_AUTH_FAILED: 'ИИ кілті қабылданбады',
    EMBEDDING_CONNECTION_FAILED: 'Қосылу қатесі',
    TRANSCRIPTION_FAILED: 'Транскрипция қатесі',
    PROCESSOR_DEPENDENCY_MISSING: 'Қажетті бағдарлама орнатылмаған',
    OCR_DEPENDENCY_MISSING: 'OCR бағдарламасы қолжетімсіз',
    MATERIAL_NO_TEXT: 'Файлдан мәтін табылмады',
    EXTRACTED_TEXT_TOO_LARGE: 'Мәтін өңдеу шегінен асты',
    INVALID_FILE_CONTENT: 'Файл мазмұны жарамсыз',
    EMBEDDING_REQUEST_FAILED: 'Embedding қатесі',
  };
  if (Object.hasOwn(summaries, code)) return summaries[code];
  if (!code && /Embedding қызметі қатесі \(429\)/i.test(message)) return 'ИИ қызметінің 429 қатесі';
  if (stage === 'text_extraction') return 'Мәтінді оқу мүмкін болмады';
  if (stage === 'chunking') return 'Мәтінді бөлу мүмкін болмады';
  if (stage === 'embedding') return 'Embedding қатесі';
  if (stage === 'llm') return 'ИИ өңдеу қатесі';
  return 'Материалды өңдеу қатесі';
}

export function legacyMaterialErrorStage(message = '') {
  if (/Embedding/i.test(message)) return 'embedding';
  if (/transcri|Whisper|LLM/i.test(message)) return 'llm';
  if (/OCR|мәтін|PDF/i.test(message)) return 'text_extraction';
  return 'processing';
}
