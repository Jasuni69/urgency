import { XP_CONFIG } from '../constants/xpTable';
import { Category, XPCalculation } from '../types';

interface CalculateXPParams {
  category: Category;
  timerMinutes: number;
  streakDays: number;
}

export function calculateXP({
  category,
  timerMinutes,
  streakDays,
}: CalculateXPParams): XPCalculation {
  const baseXP = XP_CONFIG.BASE_XP;

  // Difficulty bonus from category multiplier
  const difficultyBonus = baseXP * (category.difficultyMultiplier - 1);

  // Timer length bonus
  let timerMultiplier = 1;
  for (const bracket of XP_CONFIG.TIMER_BONUS_BRACKETS) {
    if (timerMinutes <= bracket.maxMinutes) {
      timerMultiplier = bracket.multiplier;
      break;
    }
  }
  const timerBonus = baseXP * (timerMultiplier - 1);

  // Streak bonus (capped at MAX_STREAK_MULTIPLIER)
  const streakMultiplier = Math.min(
    1 + streakDays * XP_CONFIG.STREAK_BONUS_PER_DAY,
    XP_CONFIG.MAX_STREAK_MULTIPLIER
  );
  const streakBonus = baseXP * (streakMultiplier - 1);

  // Calculate total XP
  const subtotal = baseXP + difficultyBonus + timerBonus;
  const totalXP = Math.round(subtotal * streakMultiplier);

  return {
    baseXP,
    difficultyBonus: Math.round(difficultyBonus),
    timerBonus: Math.round(timerBonus),
    streakBonus: Math.round(streakBonus * subtotal / baseXP),
    totalXP,
  };
}

// Get a preview of XP without streak bonus
export function previewXP(category: Category, timerMinutes: number): number {
  const { totalXP } = calculateXP({
    category,
    timerMinutes,
    streakDays: 0,
  });
  return totalXP;
}

// Get XP breakdown as a formatted string for display
export function formatXPBreakdown(calculation: XPCalculation): string[] {
  const lines: string[] = [];
  lines.push(`Base: +${calculation.baseXP} XP`);

  if (calculation.difficultyBonus > 0) {
    lines.push(`Difficulty: +${calculation.difficultyBonus} XP`);
  }

  if (calculation.timerBonus > 0) {
    lines.push(`Timer: +${calculation.timerBonus} XP`);
  }

  if (calculation.streakBonus > 0) {
    lines.push(`Streak: +${calculation.streakBonus} XP`);
  }

  return lines;
}
