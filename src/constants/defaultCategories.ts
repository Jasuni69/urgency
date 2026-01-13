import { Category } from '../types';
import { colors } from './theme';

export const defaultCategories: Omit<Category, 'id'>[] = [
  {
    name: 'Sweets/Candy',
    emoji: '🍬',
    color: colors.category.pink,
    defaultTimerMinutes: 20,
    difficultyMultiplier: 1,
    sortOrder: 0,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Junk Food',
    emoji: '🍔',
    color: colors.category.orange,
    defaultTimerMinutes: 45,
    difficultyMultiplier: 1.5,
    sortOrder: 1,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Takeout/Delivery',
    emoji: '🥡',
    color: colors.category.red,
    defaultTimerMinutes: 45,
    difficultyMultiplier: 2,
    sortOrder: 2,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Coffee/Caffeine',
    emoji: '☕',
    color: colors.category.amber,
    defaultTimerMinutes: 20,
    difficultyMultiplier: 1,
    sortOrder: 3,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Online Shopping',
    emoji: '🛒',
    color: colors.category.blue,
    defaultTimerMinutes: 60 * 24 * 3, // 3 days
    difficultyMultiplier: 3,
    sortOrder: 4,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Big Purchase €100+',
    emoji: '💸',
    color: colors.category.emerald,
    defaultTimerMinutes: 60 * 24 * 30, // 30 days
    difficultyMultiplier: 5,
    sortOrder: 5,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Texting Ex',
    emoji: '💔',
    color: colors.category.rose,
    defaultTimerMinutes: 60 * 24, // 24 hours
    difficultyMultiplier: 4,
    sortOrder: 6,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Venting/Ranting',
    emoji: '😤',
    color: colors.category.yellow,
    defaultTimerMinutes: 120, // 2 hours
    difficultyMultiplier: 2,
    sortOrder: 7,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'New Subscription',
    emoji: '📱',
    color: colors.category.violet,
    defaultTimerMinutes: 60 * 24 * 7, // 7 days
    difficultyMultiplier: 3,
    sortOrder: 8,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Alcohol',
    emoji: '🍺',
    color: colors.category.amber,
    defaultTimerMinutes: 60, // 1 hour
    difficultyMultiplier: 2,
    sortOrder: 9,
    isDefault: true,
    isHidden: false,
  },
  {
    name: 'Social Media Post',
    emoji: '📲',
    color: colors.category.cyan,
    defaultTimerMinutes: 60 * 6, // 6 hours
    difficultyMultiplier: 1.5,
    sortOrder: 10,
    isDefault: true,
    isHidden: false,
  },
];
