import assert from 'node:assert/strict';
import test from 'node:test';
import {
  outlineSchema,
  parseOutlineJson,
  analyzeOutline,
  buildTopicSource,
  chunkPages,
  mergeOutlinesLocally,
} from '../server/services/outline-generator.js';

function validOutline() {
  return {
    title: 'Programming',
    language: 'en',
    topics: [
      {
        id: 'intro',
        title: 'Intro',
        summary: 'An introduction topic based on the document text.',
        keyConcepts: ['variables'],
        definitions: ['variable: a named storage'],
        difficulty: 'easy',
        sourcePages: [1],
      },
      {
        id: 'loops',
        title: 'Loops',
        summary: 'A loops topic based on the document text.',
        keyConcepts: ['for', 'while'],
        definitions: [],
        difficulty: 'medium',
        sourcePages: [2],
      },
    ],
  };
}

test('outline JSON accepts the required strict shape', () => {
  assert.deepEqual(parseOutlineJson(JSON.stringify(validOutline())), validOutline());
});

test('outline JSON rejects missing topics, empty titles, and unknown fields', () => {
  assert.throws(() => outlineSchema.parse({ title: 'X', language: 'en', topics: [] }));
  const badTitle = validOutline();
  badTitle.topics[0].title = ' ';
  assert.throws(() => outlineSchema.parse(badTitle));
  const extraField = { ...validOutline(), surprise: true };
  assert.throws(() => outlineSchema.parse(extraField));
  const badDifficulty = validOutline();
  badDifficulty.topics[0].difficulty = 'expert';
  assert.throws(() => outlineSchema.parse(badDifficulty));
  const nestedExtraField = validOutline();
  nestedExtraField.topics[0].unsupported = true;
  assert.throws(() => outlineSchema.parse(nestedExtraField));
});

test('chunkPages keeps pages together under the size limit and preserves order', () => {
  const pages = [
    { number: 1, text: 'a'.repeat(500) },
    { number: 2, text: 'b'.repeat(500) },
    { number: 3, text: 'c'.repeat(500) },
  ];
  const chunks = chunkPages(pages, 1000);
  assert.ok(chunks.length >= 2, 'a multi-page document is chunked');
  const flat = chunks.flatMap((chunk) => chunk.pages.map((page) => page.number));
  assert.deepEqual(flat, [1, 2, 3], 'page order is preserved across chunks');
});

test('buildTopicSource returns only the requested pages, falling back to the whole document', () => {
  const pages = [
    { number: 1, text: 'Page one text.' },
    { number: 2, text: 'Page two text.' },
    { number: 3, text: 'Page three text.' },
  ];
  const onlyTwo = buildTopicSource(pages, [2]);
  assert.match(onlyTwo, /Page two text/);
  assert.doesNotMatch(onlyTwo, /Page one text/);
  const fallback = buildTopicSource(pages, []);
  assert.match(fallback, /Page one text/);
  assert.match(fallback, /Page three text/);
});

test('mergeOutlinesLocally concatenates topics and de-duplicates by title', () => {
  const first = {
    title: 'Course',
    language: 'en',
    topics: [{ id: 'a', title: 'Alpha', summary: 'alpha summary here', keyConcepts: [], definitions: [], difficulty: 'easy', sourcePages: [1] }],
  };
  const second = {
    title: 'Course 2',
    language: 'en',
    topics: [
      { id: 'b', title: 'Alpha', summary: 'dup', keyConcepts: [], definitions: [], difficulty: 'easy', sourcePages: [2] },
      { id: 'c', title: 'Beta', summary: 'beta summary here', keyConcepts: [], definitions: [], difficulty: 'easy', sourcePages: [3] },
    ],
  };
  const merged = mergeOutlinesLocally(first, second);
  assert.equal(merged.title, 'Course', 'keeps the first outline title');
  assert.deepEqual(merged.topics.map((topic) => topic.title), ['Alpha', 'Beta']);
});

test('analyzeOutline summarizes a short document in a single LLM pass', async () => {
  const previousApiKey = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  let calls = 0;
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(validOutline()) } }] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  try {
    const outline = await analyzeOutline([{ number: 1, text: 'A sufficiently long source page.' }]);
    assert.equal(outline.title, 'Programming');
    assert.equal(outline.topics.length, 2);
    assert.equal(calls, 1, 'a short document is summarized in one pass');
  } finally {
    globalThis.fetch = previousFetch;
    if (previousApiKey === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previousApiKey;
  }
});

test('analyzeOutline merges partial outlines for long documents (map then reduce)', async () => {
  const previousApiKey = process.env.LLM_API_KEY;
  const previousFetch = globalThis.fetch;
  const calls = [];
  const systemPrompts = [];
  process.env.LLM_API_KEY = 'test-key';
  globalThis.fetch = async (_url, options) => {
    const request = JSON.parse(options.body);
    calls.push(request.messages[1].content);
    systemPrompts.push(request.messages[0].content);
    const isMerge = calls.length > 1;
    const content = isMerge
      ? JSON.stringify(validOutline())
      : JSON.stringify({
        title: 'Part',
        language: 'en',
        topics: [{ id: `p${calls.length}`, title: `Part ${calls.length}`, summary: 'A partial topic summary for this chunk.', keyConcepts: [], definitions: [], difficulty: 'easy', sourcePages: [1] }],
      });
    return new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  try {
    // Force two chunks by using a tiny chunk size, so map (2 calls) then merge (1).
    const outline = await analyzeOutline(
      [
        { number: 1, text: 'Page one chunk text content here, repeated enough to exceed the tiny chunk limit.' },
        { number: 2, text: 'Page two chunk text content here, repeated enough to exceed the tiny chunk limit.' },
      ],
      { chunkChars: 60 },
    );
    assert.equal(calls.length, 3, 'two chunk summaries plus one merge');
    assert.match(systemPrompts[2], /merge|Merge/i, 'the third call is the merge step');
    assert.equal(outline.topics.length, 2);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousApiKey === undefined) delete process.env.LLM_API_KEY;
    else process.env.LLM_API_KEY = previousApiKey;
  }
});
