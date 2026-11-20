import assert from 'node:assert/strict';
import test from 'node:test';
import { splitIntoTopics, splitSyllabusIntoWeeks } from '../server/services/topic-splitter.js';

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

test('syllabus parsing maps week headings to ordered quest topics', () => {
  const topics = splitSyllabusIntoWeeks([
    'Week 1: Programming basics',
    'Variables, types, and simple expressions are covered this week.',
    '',
    'Week 2: Conditions',
    'Practice conditional expressions and branching.',
  ].join('\n'));
  assert.equal(topics.length, 2);
  assert.equal(topics[0].weekLabel, 'Week 1');
  assert.equal(topics[0].title, 'Programming basics');
  assert.equal(topics[0].generatedFromTitle, false);
  assert.equal(topics[1].weekLabel, 'Week 2');
});

test('syllabus parsing marks title-only entries and recognizes date-based weeks', () => {
  const topics = splitSyllabusIntoWeeks([
    '2026-09-01: Data structures',
    '2026-09-08: Recursion',
  ].join('\n'));
  assert.equal(topics.length, 2);
  assert.equal(topics[0].weekLabel, '2026-09-01');
  assert.equal(topics[0].generatedFromTitle, true);
  assert.equal(topics[1].title, 'Recursion');
});
