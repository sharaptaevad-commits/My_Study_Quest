import assert from 'node:assert/strict';
import test from 'node:test';
import { generateMission, parseMissionJson, missionSchema } from '../server/services/course-generator.js';

function validTopic() {
  return {
    title: 'Topic title',
    summary: '',
    difficulty: 'medium',
    sourceText: 'A sufficiently long source document body text for grounding the mission.',
    keyConcepts: ['a concept'],
    definitions: ['term: meaning'],
    sourcePages: [1],
  };
}

function validMission() {
  return {
    title: 'Topic title',
    summary: 'A concise summary based only on the source text.',
    difficulty: 'medium',
    flashcards: [{
      front: 'What is a concept?',
      back: 'A concept described in the supplied text.',
      sourcePage: 1,
      sourceQuote: 'concept described in the supplied text',
    }],
    quiz: Array.from({ length: 5 }, (_, index) => ({
      question: `Question ${index + 1}?`,
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 0,
      explanation: 'The source text states this.',
      sourcePage: 1,
      sourceQuote: 'a sufficiently long source document',
    })),
    tasks: [
      { title: 'Task one', description: 'Apply the described idea.' },
      { title: 'Task two', description: 'Summarize the source example.' },
    ],
  };
}

test('mission JSON accepts the required strict mission shape with source citations', () => {
  assert.deepEqual(parseMissionJson(JSON.stringify(validMission())), validMission());
});

test('mission JSON rejects extra fields and quizzes without exactly five questions', () => {
  const extraField = { ...validMission(), unsupported: true };
  assert.throws(() => parseMissionJson(JSON.stringify(extraField)));
  const shortQuiz = { ...validMission(), quiz: validMission().quiz.slice(0, 4) };
  assert.throws(() => parseMissionJson(JSON.stringify(shortQuiz)));
});

test('mission JSON rejects a source quote longer than 20 words', () => {
  const longQuote = Array.from({ length: 25 }, (_, i) => `word${i}`).join(' ');
  const bad = { ...validMission(), quiz: validMission().quiz.map((item) => ({ ...item, sourceQuote: longQuote })) };
  // Each quiz item's sourceQuote must be short; 25 words exceeds the 20-word intent.
  assert.throws(() => missionSchema.parse(bad));
  const twentyWords = Array.from({ length: 20 }, (_, i) => `word${i}`).join(' ');
  const boundary = { ...validMission(), quiz: validMission().quiz.map((item) => ({ ...item, sourceQuote: twentyWords })) };
  assert.throws(() => missionSchema.parse(boundary), 'the quote must be fewer than 20 words');
});

test('mission JSON requires a page number and quote on every quiz question and flashcard', () => {
  const missingQuizQuote = validMission();
  delete missingQuizQuote.quiz[0].sourceQuote;
  assert.throws(() => missionSchema.parse(missingQuizQuote));
  const missingFlashcardPage = validMission();
  delete missingFlashcardPage.flashcards[0].sourcePage;
  assert.throws(() => missionSchema.parse(missingFlashcardPage));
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
    const result = await generateMission(validTopic());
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
    await generateMission({ title: 'Recursion', summary: '', difficulty: 'medium', sourceText: 'Week 3: Recursion', keyConcepts: [], definitions: [], sourcePages: [1] }, { generatedFromTitle: true });
    assert.match(systemPrompt, /source contains only a syllabus topic title/i);
    assert.match(systemPrompt, /generic study\/practice assignments/i);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousApiKey === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previousApiKey;
  }
});

test('mission generation instructs source page and short source quote citations', async () => {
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
    await generateMission({ title: 'Topic', summary: '', difficulty: 'medium', sourceText: 'Body text.', keyConcepts: [], definitions: [], sourcePages: [2, 3] });
    assert.match(systemPrompt, /sourcePage/i);
    assert.match(systemPrompt, /under 20 words/i);
    assert.match(systemPrompt, /2, 3/);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousApiKey === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previousApiKey;
  }
});
