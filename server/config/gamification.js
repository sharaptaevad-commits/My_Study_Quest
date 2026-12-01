export const XP_PER_LEVEL = Math.max(1, Number.parseInt(process.env.XP_PER_LEVEL || '500', 10) || 500);
export const DAILY_MISSION_XP_CAP = Math.max(1, Number.parseInt(process.env.DAILY_MISSION_XP_CAP || '150', 10) || 150);
export const MISSION_XP = Object.freeze({ easy: 25, medium: 50, hard: 75 });
export const QUIZ_XP_PER_CORRECT = 5;
export const FIRST_TRY_PERFECT_BONUS = 20;
export const FOCUS_XP_PER_SESSION = 10;
export const FOCUS_SESSIONS_PER_DAY = 8;

export function getLevelForXp(totalXp, xpPerLevel = XP_PER_LEVEL) {
  return Math.max(1, Math.floor(Math.max(0, totalXp) / xpPerLevel));
}

function dayNumber(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return Date.UTC(year, month - 1, day) / 86400000;
}

export function getNextStreak(currentStreak, lastMissionDate, today) {
  if (lastMissionDate === today) return Math.max(1, currentStreak);
  if (!lastMissionDate) return 1;
  return dayNumber(today) - dayNumber(lastMissionDate) === 1 ? currentStreak + 1 : 1;
}

export function getCurrentStreak(currentStreak, lastMissionDate, today) {
  if (!lastMissionDate) return 0;
  const daysSinceActivity = dayNumber(today) - dayNumber(lastMissionDate);
  return daysSinceActivity <= 1 ? currentStreak : 0;
}

export function calculateMissionXp({
  difficulty,
  correctCount,
  totalQuestions = 5,
  firstTry,
  baseAlreadyAwarded,
  quizAlreadyAwarded,
  dailyXp,
  dailyCap = DAILY_MISSION_XP_CAP,
}) {
  const desiredBase = baseAlreadyAwarded ? 0 : (MISSION_XP[difficulty] || 0);
  const desiredQuiz = quizAlreadyAwarded
    ? 0
    : Math.max(0, correctCount) * QUIZ_XP_PER_CORRECT
      + (firstTry && correctCount === totalQuestions ? FIRST_TRY_PERFECT_BONUS : 0);
  const remaining = Math.max(0, dailyCap - dailyXp);
  const base = Math.min(desiredBase, remaining);
  const quiz = Math.min(desiredQuiz, remaining - base);
  return { base, quiz, total: base + quiz };
}
