// Core data models for the Impulse Control App

export type ImpulseStatus = 'active' | 'resisted' | 'indulged' | 'expired';

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  defaultTimerMinutes: number;
  difficultyMultiplier: number; // 1x-5x, affects XP calculation
  sortOrder: number;
  isDefault: boolean;
  isHidden: boolean;
}

export interface Impulse {
  id: string;
  categoryId: string;
  description?: string;
  estimatedCost?: number;
  reason?: string;
  createdAt: number; // timestamp
  expiresAt: number; // timestamp
  status: ImpulseStatus;
  resolvedAt?: number; // timestamp
}

export interface UserStats {
  totalXP: number;
  level: number;
  streakFreezes: number;
  lifetimeResisted: number;
  lifetimeIndulged: number;
  moneySaved: number;
}

export interface CategoryStreak {
  categoryId: string;
  currentStreak: number;
  longestStreak: number;
  lastResistedAt?: number; // timestamp
}

export interface UserSettings {
  notificationsEnabled: boolean;
  autoExpireBehavior: 'prompt' | 'resist' | 'indulge';
  darkMode: 'system' | 'light' | 'dark';
}

// Store interfaces
export interface ImpulseStore {
  impulses: Impulse[];
  addImpulse: (impulse: Omit<Impulse, 'id' | 'createdAt' | 'status'>) => Impulse;
  resolveImpulse: (id: string, status: 'resisted' | 'indulged') => void;
  expireImpulse: (id: string) => void;
  deleteImpulse: (id: string) => void;
  getActiveImpulses: () => Impulse[];
  getImpulsesByCategory: (categoryId: string) => Impulse[];
  loadImpulses: () => Promise<void>;
}

export interface CategoryStore {
  categories: Category[];
  streaks: CategoryStreak[];
  addCategory: (category: Omit<Category, 'id' | 'sortOrder'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (categoryIds: string[]) => void;
  updateStreak: (categoryId: string, resisted: boolean) => void;
  getVisibleCategories: () => Category[];
  getCategoryById: (id: string) => Category | undefined;
  loadCategories: () => Promise<void>;
}

export interface StatsStore {
  stats: UserStats;
  settings: UserSettings;
  addXP: (amount: number) => void;
  recordResist: (cost?: number) => void;
  recordIndulge: () => void;
  useStreakFreeze: () => boolean;
  earnStreakFreeze: () => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  resetStats: () => void;
  loadStats: () => Promise<void>;
}

// XP calculation types
export interface XPCalculation {
  baseXP: number;
  difficultyBonus: number;
  timerBonus: number;
  streakBonus: number;
  totalXP: number;
}

// Navigation types
export type RootStackParamList = {
  '(tabs)': undefined;
  'modal': undefined;
  'add-impulse': { categoryId?: string };
  'resolve': { impulseId: string };
  'category-edit': { categoryId?: string };
};
