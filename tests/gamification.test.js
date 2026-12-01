import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateMissionXp,
  getCurrentStreak,
  getLevelForXp,
  getNextStreak,
} from '../server/config/gamification.js';

test('levels advance at the configured cumulative XP threshold', () => {
  assert.equal(getLevelForXp(0, 500), 1);
  assert.equal(getLevelForXp(999, 500), 1);
  assert.equal(getLevelForXp(1000, 500), 2);
  assert.equal(getLevelForXp(1500, 500), 3);
});

test('streak grows for consecutive days, remains stable for the current day, and resets after a gap', () => {
  assert.equal(getNextStreak(0, null, '2026-11-19'), 1);
  assert.equal(getNextStreak(2, '2026-11-18', '2026-11-19'), 3);
  assert.equal(getNextStreak(3, '2026-11-19', '2026-11-19'), 3);
  assert.equal(getNextStreak(5, '2026-11-16', '2026-11-19'), 1);
  assert.equal(getCurrentStreak(5, '2026-11-16', '2026-11-19'), 0);
});

test('mission XP is awarded once, includes quiz and first-try bonuses, and respects its daily cap', () => {
  assert.deepEqual(calculateMissionXp({
    difficulty: 'hard',
    correctCount: 5,
    firstTry: true,
    baseAlreadyAwarded: false,
    quizAlreadyAwarded: false,
    dailyXp: 0,
  }), { base: 75, quiz: 45, total: 120 });
  assert.deepEqual(calculateMissionXp({
    difficulty: 'hard',
    correctCount: 5,
    firstTry: false,
    baseAlreadyAwarded: true,
    quizAlreadyAwarded: true,
    dailyXp: 120,
  }), { base: 0, quiz: 0, total: 0 });
  assert.deepEqual(calculateMissionXp({
    difficulty: 'hard',
    correctCount: 3,
    firstTry: false,
    baseAlreadyAwarded: true,
    quizAlreadyAwarded: false,
    dailyXp: 100,
  }), { base: 0, quiz: 15, total: 15 });
  assert.deepEqual(calculateMissionXp({
    difficulty: 'hard',
    correctCount: 5,
    firstTry: true,
    baseAlreadyAwarded: false,
    quizAlreadyAwarded: false,
    dailyXp: 140,
    dailyCap: 150,
  }), { base: 10, quiz: 0, total: 10 });
  assert.deepEqual(calculateMissionXp({
    difficulty: 'easy',
    correctCount: 4,
    totalQuestions: 4,
    firstTry: true,
    baseAlreadyAwarded: false,
    quizAlreadyAwarded: false,
    dailyXp: 0,
  }), { base: 25, quiz: 40, total: 65 });
});
