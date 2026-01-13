import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserStats, UserSettings } from '../types';
import { getLevelFromXP } from '../constants/xpTable';

const STATS_KEY = '@user_stats';
const SETTINGS_KEY = '@user_settings';

const DEFAULT_STATS: UserStats = {
  totalXP: 0,
  level: 1,
  streakFreezes: 0,
  lifetimeResisted: 0,
  lifetimeIndulged: 0,
  moneySaved: 0,
};

const DEFAULT_SETTINGS: UserSettings = {
  notificationsEnabled: true,
  autoExpireBehavior: 'prompt',
  darkMode: 'system',
};

interface StatsStore {
  stats: UserStats;
  settings: UserSettings;
  isLoaded: boolean;
  addXP: (amount: number) => { leveledUp: boolean; newLevel: number };
  recordResist: (cost?: number) => void;
  recordIndulge: () => void;
  useStreakFreeze: () => boolean;
  earnStreakFreeze: () => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  resetStats: () => void;
  loadStats: () => Promise<void>;
}

export const useStatsStore = create<StatsStore>((set, get) => ({
  stats: DEFAULT_STATS,
  settings: DEFAULT_SETTINGS,
  isLoaded: false,

  addXP: (amount) => {
    let leveledUp = false;
    let newLevel = get().stats.level;

    set((state) => {
      const newTotalXP = state.stats.totalXP + amount;
      const calculatedLevel = getLevelFromXP(newTotalXP);

      if (calculatedLevel > state.stats.level) {
        leveledUp = true;
        newLevel = calculatedLevel;
      }

      const newStats = {
        ...state.stats,
        totalXP: newTotalXP,
        level: calculatedLevel,
      };

      AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
      return { stats: newStats };
    });

    return { leveledUp, newLevel };
  },

  recordResist: (cost) => {
    set((state) => {
      const newStats = {
        ...state.stats,
        lifetimeResisted: state.stats.lifetimeResisted + 1,
        moneySaved: state.stats.moneySaved + (cost || 0),
      };
      AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
      return { stats: newStats };
    });
  },

  recordIndulge: () => {
    set((state) => {
      const newStats = {
        ...state.stats,
        lifetimeIndulged: state.stats.lifetimeIndulged + 1,
      };
      AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
      return { stats: newStats };
    });
  },

  useStreakFreeze: () => {
    const state = get();
    if (state.stats.streakFreezes <= 0) {
      return false;
    }

    set((state) => {
      const newStats = {
        ...state.stats,
        streakFreezes: state.stats.streakFreezes - 1,
      };
      AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
      return { stats: newStats };
    });

    return true;
  },

  earnStreakFreeze: () => {
    set((state) => {
      const newStats = {
        ...state.stats,
        streakFreezes: state.stats.streakFreezes + 1,
      };
      AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
      return { stats: newStats };
    });
  },

  updateSettings: (newSettings) => {
    set((state) => {
      const updatedSettings = { ...state.settings, ...newSettings };
      AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(updatedSettings));
      return { settings: updatedSettings };
    });
  },

  resetStats: () => {
    set({ stats: DEFAULT_STATS });
    AsyncStorage.setItem(STATS_KEY, JSON.stringify(DEFAULT_STATS));
  },

  loadStats: async () => {
    try {
      const [storedStats, storedSettings] = await Promise.all([
        AsyncStorage.getItem(STATS_KEY),
        AsyncStorage.getItem(SETTINGS_KEY),
      ]);

      const stats = storedStats ? JSON.parse(storedStats) : DEFAULT_STATS;
      const settings = storedSettings ? JSON.parse(storedSettings) : DEFAULT_SETTINGS;

      set({ stats, settings, isLoaded: true });
    } catch (error) {
      console.error('Failed to load stats:', error);
      set({ isLoaded: true });
    }
  },
}));
