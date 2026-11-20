import assert from 'node:assert/strict';
import test from 'node:test';
import { splitIntoTopics } from '../server/services/topic-splitter.js';

test('splits a document on numbered/heading lines into one topic per heading', () => {
  const text = [
    '1. Intro',
    'Paragraph one body text about the intro topic.',
    '',
    '2. Loops',
    'Paragraph two body text about loops and iteration.',
    '',
    '3. Arrays',
    'Paragraph three body text about arrays and storage.',
  ].join('\n');
  const topics = splitIntoTopics(text);
  assert.ok(topics.length >= 3);
  assert.equal(topics[0].title, '1. Intro');
  assert.match(topics[0].sourceText, /body text about the intro/);
  assert.match(topics[1].sourceText, /loops and iteration/);
});

test('chunks text by roughly 1500 tokens with overlap when there are no headings', () => {
  const paragraph = 'A '.repeat(1200) + 'word '.repeat(1200) + 'end.';
  const topics = splitIntoTopics(`No headings here.\n\n${paragraph}`);
  assert.ok(topics.length >= 2, 'a long document without headings is split into multiple topics');
  topics.forEach((topic, index) => {
    assert.equal(topic.title, `Topic ${index + 1}`);
    assert.ok(topic.sourceText.length > 0);
  });
});

test('does not treat a single short line as multiple topics', () => {
  const topics = splitIntoTopics('Only one line of body text in this tiny document.');
  assert.equal(topics.length, 1);
});
