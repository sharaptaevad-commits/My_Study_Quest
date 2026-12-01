import assert from 'node:assert/strict';
import test from 'node:test';
import { verifyMission } from '../server/services/mission-verifier.js';

function quiz(count = 5) {
  return Array.from({ length: count }, (_, index) => ({
    question: `Question ${index + 1}?`,
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 0,
    explanation: 'Supported by the source text.',
    sourceQuote: 'supporting quote from the document',
    sourcePage: 1,
  }));
}

function flashcards(count = 2) {
  return Array.from({ length: count }, (_, index) => ({
    front: `Concept ${index + 1}?`,
    back: 'An answer supported by the document.',
    sourceQuote: 'a short supporting quote',
    sourcePage: 1,
  }));
}

function mockFetchWithVerdicts(questionSupported, flashcardSupported, previous) {
  const response = {
    questions: questionSupported.map((supported, questionIndex) => ({ questionIndex, supported })),
    flashcards: flashcardSupported.map((supported, flashcardIndex) => ({ flashcardIndex, supported })),
  };
  return async () => new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(response) } }] }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

test('verification flags unsupported items without breaking the five-question quiz', async () => {
  const previous = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = mockFetchWithVerdicts([true, false, true, true, true], [true, false]);
  try {
    const result = await verifyMission({
      title: 'Topic',
      sourceText: 'A long enough source text for verification.',
      quiz: quiz(),
      flashcards: flashcards(),
    });
    assert.equal(result.quiz.length, 5, 'the generated five-question quiz is retained for teacher review');
    assert.equal(result.flashcards.length, 2);
    assert.deepEqual(result.dropped.questionIndexes, []);
    assert.deepEqual(result.dropped.flashcardIndexes, []);
    assert.deepEqual(result.flagged.questionIndexes, [1]);
    assert.deepEqual(result.flagged.flashcardIndexes, [1]);
    assert.equal(result.error, undefined);
  } finally {
    globalThis.fetch = previousFetch;
    if (previous === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previous;
  }
});

test('verification keeps all items when every answer is supported', async () => {
  const previous = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = mockFetchWithVerdicts([true, true, true, true, true], [true, true]);
  try {
    const result = await verifyMission({
      title: 'Topic',
      sourceText: 'A long enough source text for verification.',
      quiz: quiz(),
      flashcards: flashcards(),
    });
    assert.equal(result.quiz.length, 5);
    assert.equal(result.flashcards.length, 2);
    assert.deepEqual(result.dropped.questionIndexes, []);
    assert.deepEqual(result.dropped.flashcardIndexes, []);
    assert.deepEqual(result.flagged.questionIndexes, []);
    assert.deepEqual(result.flagged.flashcardIndexes, []);
  } finally {
    globalThis.fetch = previousFetch;
    if (previous === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previous;
  }
});

test('verification flags every item when the LLM call fails', async () => {
  const previous = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = async () => {
    throw Object.assign(new Error('boom'), { code: 'LLM_REQUEST_FAILED', status: 502 });
  };
  try {
    const quizItems = quiz();
    const flash = flashcards();
    const result = await verifyMission({
      title: 'Topic',
      sourceText: 'A long enough source text for verification.',
      quiz: quizItems,
      flashcards: flash,
    });
    assert.equal(result.quiz.length, 5, 'all questions are kept when verification cannot run');
    assert.equal(result.flashcards.length, 2);
    assert.deepEqual(result.dropped.questionIndexes, []);
    assert.deepEqual(result.flagged.questionIndexes, [0, 1, 2, 3, 4]);
    assert.deepEqual(result.flagged.flashcardIndexes, [0, 1]);
    assert.equal(result.error, 'LLM_REQUEST_FAILED', 'the failure is surfaced but not fatal');
  } finally {
    globalThis.fetch = previousFetch;
    if (previous === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previous;
  }
});

test('verification without an LLM configured flags all items as unverified', async () => {
  const previous = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  if (previous === undefined) delete process.env.LLM_API_KEY;
  else process.env.LLM_API_KEY = undefined;
  globalThis.fetch = async () => { throw new Error('should not be called'); };
  try {
    const result = await verifyMission({
      title: 'Topic',
      sourceText: 'A long enough source text for verification.',
      quiz: quiz(),
      flashcards: flashcards(),
    });
    assert.equal(result.quiz.length, 5);
    assert.equal(result.flashcards.length, 2);
    assert.deepEqual(result.dropped.questionIndexes, []);
    assert.deepEqual(result.flagged.questionIndexes, [0, 1, 2, 3, 4]);
    assert.deepEqual(result.flagged.flashcardIndexes, [0, 1]);
    assert.equal(result.error, 'LLM_NOT_CONFIGURED');
  } finally {
    globalThis.fetch = previousFetch;
    if (previous === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previous;
  }
});

test('a missing verifier verdict flags that item as unverified', async () => {
  const previous = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = async () => new Response(JSON.stringify({
    choices: [{
      message: {
        content: JSON.stringify({
          questions: [{ questionIndex: 0, supported: true }],
          flashcards: [{ flashcardIndex: 0, supported: true }],
        }),
      },
    }],
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  try {
    const result = await verifyMission({
      title: 'Topic',
      sourceText: 'A long enough source text for verification.',
      quiz: quiz(),
      flashcards: flashcards(),
    });
    assert.deepEqual(result.flagged.questionIndexes, [1, 2, 3, 4]);
    assert.deepEqual(result.flagged.flashcardIndexes, [1]);
  } finally {
    globalThis.fetch = previousFetch;
    if (previous === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previous;
  }
});
