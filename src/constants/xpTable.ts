// XP and leveling system configuration

export const XP_CONFIG = {
  // Base XP earned for resisting an impulse
  BASE_XP: 10,

  // Maximum streak multiplier
  MAX_STREAK_MULTIPLIER: 3,

  // Days needed for a 7-day streak freeze reward
  DAYS_FOR_STREAK_FREEZE: 7,

  // Timer length bonus brackets (in minutes)
  TIMER_BONUS_BRACKETS: [
    { maxMinutes: 30, multiplier: 1 },      // Short: 1x
    { maxMinutes: 120, multiplier: 1.25 },  // Medium: 1.25x
    { maxMinutes: 1440, multiplier: 1.5 },  // Day: 1.5x
    { maxMinutes: 10080, multiplier: 2 },   // Week: 2x
    { maxMinutes: Infinity, multiplier: 2.5 }, // Month+: 2.5x
  ],

  // Streak bonus multiplier per day (caps at MAX_STREAK_MULTIPLIER)
  STREAK_BONUS_PER_DAY: 0.1,
};

// Level thresholds - XP required to reach each level
export const LEVEL_THRESHOLDS: number[] = [
  0,      // Level 1
  100,    // Level 2
  250,    // Level 3
  500,    // Level 4
  1000,   // Level 5
  2000,   // Level 6
  4000,   // Level 7
  7000,   // Level 8
  11000,  // Level 9
  16000,  // Level 10
  22000,  // Level 11
  30000,  // Level 12
  40000,  // Level 13
  52000,  // Level 14
  66000,  // Level 15
  82000,  // Level 16
  100000, // Level 17
  120000, // Level 18
  145000, // Level 19
  175000, // Level 20
];

// Level titles for display
export const LEVEL_TITLES: string[] = [
  'Novice',           // 1
  'Apprentice',       // 2
  'Initiate',         // 3
  'Student',          // 4
  'Practitioner',     // 5
  'Adept',            // 6
  'Expert',           // 7
  'Veteran',          // 8
  'Master',           // 9
  'Grandmaster',      // 10
  'Sage',             // 11
  'Enlightened',      // 12
  'Transcendent',     // 13
  'Ascended',         // 14
  'Legendary',        // 15
  'Mythic',           // 16
  'Divine',           // 17
  'Eternal',          // 18
  'Infinite',         // 19
  'Absolute',         // 20
];

// Calculate level from XP
export function getLevelFromXP(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      return i + 1;
    }
  }
  return 1;
}

// Get XP progress within current level (0-1)
export function getLevelProgress(xp: number): number {
  const level = getLevelFromXP(xp);
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] || 0;
  const nextThreshold = LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];

  if (level >= LEVEL_THRESHOLDS.length) {
    return 1; // Max level
  }

  const progressInLevel = xp - currentThreshold;
  const xpNeededForLevel = nextThreshold - currentThreshold;

  return progressInLevel / xpNeededForLevel;
}

// Get XP needed for next level
export function getXPForNextLevel(xp: number): number {
  const level = getLevelFromXP(xp);
  if (level >= LEVEL_THRESHOLDS.length) {
    return 0; // Max level
  }
  return LEVEL_THRESHOLDS[level] - xp;
}

// Get level title
export function getLevelTitle(level: number): string {
  return LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)] || 'Novice';
}
