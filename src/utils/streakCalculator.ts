import { CategoryStreak } from '../types';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

interface UpdateStreakParams {
  streak: CategoryStreak;
  resisted: boolean;
  now?: number;
}

export function updateStreak({
  streak,
  resisted,
  now = Date.now(),
}: UpdateStreakParams): CategoryStreak {
  if (!resisted) {
    // Indulged - reset current streak
    return {
      ...streak,
      currentStreak: 0,
    };
  }

  const lastResisted = streak.lastResistedAt;

  // If no previous resist, start streak at 1
  if (!lastResisted) {
    return {
      ...streak,
      currentStreak: 1,
      longestStreak: Math.max(1, streak.longestStreak),
      lastResistedAt: now,
    };
  }

  const daysSinceLastResist = Math.floor((now - lastResisted) / ONE_DAY_MS);

  if (daysSinceLastResist === 0) {
    // Same day - streak continues but doesn't increment
    return {
      ...streak,
      lastResistedAt: now,
    };
  } else if (daysSinceLastResist === 1) {
    // Next day - increment streak
    const newStreak = streak.currentStreak + 1;
    return {
      ...streak,
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, streak.longestStreak),
      lastResistedAt: now,
    };
  } else {
    // Gap in days - reset streak
    return {
      ...streak,
      currentStreak: 1,
      lastResistedAt: now,
    };
  }
}

export function applyStreakFreeze(streak: CategoryStreak): CategoryStreak {
  // Streak freeze prevents reset when you slip up
  // Just maintains the current streak without resetting
  return streak;
}

export function isStreakAtRisk(streak: CategoryStreak, now = Date.now()): boolean {
  if (!streak.lastResistedAt || streak.currentStreak === 0) {
    return false;
  }

  const hoursSinceLastResist = (now - streak.lastResistedAt) / (60 * 60 * 1000);
  // At risk if more than 20 hours since last resist
  return hoursSinceLastResist >= 20;
}

export function getStreakDaysUntilFreeze(currentStreak: number): number {
  const daysForFreeze = 7;
  const daysIntoWeek = currentStreak % daysForFreeze;
  return daysForFreeze - daysIntoWeek;
}

export function shouldEarnStreakFreeze(
  previousStreak: number,
  newStreak: number
): boolean {
  const daysForFreeze = 7;
  // Check if we crossed a 7-day boundary
  return Math.floor(newStreak / daysForFreeze) > Math.floor(previousStreak / daysForFreeze);
}

export function createInitialStreak(categoryId: string): CategoryStreak {
  return {
    categoryId,
    currentStreak: 0,
    longestStreak: 0,
    lastResistedAt: undefined,
  };
}
