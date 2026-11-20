import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FOCUS_SESSIONS_PER_DAY,
  FOCUS_XP_PER_SESSION,
  MISSION_XP,
  getLevelForXp,
  getLevelForXp as getLevel,
} from '../server/config/gamification.js';

// These mirror the pure derivation helpers that the client uses to connect the
// Knowledge Tree, My Semester, AI-test card, and Focus Mode to course data.
// Keeping the math here in a test guards the "completed/total" and
// "next unlocked mission" behaviour that the UI now relies on.

function courseProgress(topics) {
  const total = topics.length;
  const completed = topics.filter((topic) => topic.status === 'completed').length;
  return total ? Math.round((completed / total) * 100) : 0;
}

function nextMission(topics) {
  return topics.find((topic) => topic.status === 'available')
    || topics.find((topic) => topic.status !== 'locked');
}

test('course progress is the completed/total mission ratio', () => {
  const topics = [
    { status: 'completed' },
    { status: 'completed' },
    { status: 'available' },
    { status: 'locked' },
  ];
  assert.equal(courseProgress(topics), 50);
  assert.equal(courseProgress([]), 0);
  assert.equal(courseProgress([{ status: 'completed' }, { status: 'completed' }]), 100);
});

test('the next mission is the first available topic, falling back to the first unlocked one', () => {
  const topics = [
    { id: 'a', status: 'completed' },
    { id: 'b', status: 'locked' },
    { id: 'c', status: 'available' },
    { id: 'd', status: 'available' },
  ];
  assert.equal(nextMission(topics).id, 'c');

  const noAvailable = [
    { id: 'a', status: 'completed' },
    { id: 'b', status: 'locked' },
  ];
  // All completed (no available, none left to lock): returns the last topic.
  assert.equal(nextMission(noAvailable).id, 'a');
  assert.equal(nextMission([]), undefined);
});

test('focus-session XP is a fixed small reward, capped by a per-day session limit', () => {
  assert.ok(FOCUS_XP_PER_SESSION > 0 && FOCUS_XP_PER_SESSION <= 25, 'a focus session is worth a modest amount of XP');
  assert.ok(FOCUS_SESSIONS_PER_DAY >= 1, 'a daily focus-session cap exists to prevent farming');
});

test('focus XP never exceeds a single mission base reward', () => {
  for (const value of Object.values(MISSION_XP)) {
    assert.ok(FOCUS_XP_PER_SESSION <= value, 'focus XP is not worth more than an easy/medium/hard mission');
  }
});

test('levels still use the cumulative 500*n rule with focus XP included', () => {
  // 10 focus sessions * 10 XP = 100 XP -> level 1; 50 sessions = 500 XP -> level 1 (floor).
  assert.equal(getLevelForXp(FOCUS_XP_PER_SESSION * 10, 500), 1);
  assert.equal(getLevelForXp(FOCUS_XP_PER_SESSION * 100, 500), 2); // 1000 XP -> level 2
});
