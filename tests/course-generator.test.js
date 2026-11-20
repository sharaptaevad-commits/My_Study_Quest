import assert from 'node:assert/strict';
import test from 'node:test';
import { generateMission, parseMissionJson } from '../server/services/course-generator.js';

function validMission() {
  return {
    title: 'Topic title',
    summary: 'A concise summary based only on the source text.',
    difficulty: 'medium',
    flashcards: [{ front: 'What is a concept?', back: 'A concept described in the supplied text.' }],
    quiz: Array.from({ length: 5 }, (_, index) => ({
      question: `Question ${index + 1}?`,
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 0,
      explanation: 'The source text states this.',
    })),
    tasks: [
      { title: 'Task one', description: 'Apply the described idea.' },
      { title: 'Task two', description: 'Summarize the source example.' },
    ],
  };
}

test('mission JSON accepts the required strict mission shape', () => {
  assert.deepEqual(parseMissionJson(JSON.stringify(validMission())), validMission());
});

test('mission JSON rejects extra fields and quizzes without exactly five questions', () => {
  const extraField = { ...validMission(), unsupported: true };
  assert.throws(() => parseMissionJson(JSON.stringify(extraField)));
  const shortQuiz = { ...validMission(), quiz: validMission().quiz.slice(0, 4) };
  assert.throws(() => parseMissionJson(JSON.stringify(shortQuiz)));
});

test('malformed JSON is rejected rather than returned as usable mission data', () => {
  assert.throws(() => parseMissionJson('{not-json'));
});

test('mission generation retries once when the first response fails schema validation', async () => {
  const previousApiKey = process.env.LLM_API_KEY;
  const previousBaseUrl = process.env.LLM_BASE_URL;
  const previousFetch = globalThis.fetch;
  let calls = 0;
  process.env.LLM_API_KEY = 'test-key';
  process.env.LLM_BASE_URL = 'https://llm.example/v1';
  globalThis.fetch = async () => {
    calls += 1;
    const content = calls === 1 ? '{"invalid":true}' : JSON.stringify(validMission());
    return new Response(JSON.stringify({ choices: [{ message: { content } }] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  try {
    const result = await generateMission('A sufficiently long source document.', 'Topic');
    assert.equal(result.title, 'Topic title');
    assert.equal(calls, 2);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousApiKey === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previousApiKey;
    if (previousBaseUrl === undefined) delete process.env.LLM_BASE_URL;
    else process.env.LLM_BASE_URL = previousBaseUrl;
  }
});

test('title-only syllabus generation is instructed to produce non-factual study tasks', async () => {
  const previousApiKey = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  let systemPrompt = '';
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = async (_url, options) => {
    const request = JSON.parse(options.body);
    systemPrompt = request.messages[0].content;
    return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(validMission()) } }] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  try {
    await generateMission('Week 3: Recursion', 'Recursion', { generatedFromTitle: true });
    assert.match(systemPrompt, /source contains only a syllabus topic title/i);
    assert.match(systemPrompt, /generic study\/practice assignments/i);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousApiKey === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previousApiKey;
  }
});
