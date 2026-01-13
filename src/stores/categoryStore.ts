import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import { Category, CategoryStreak } from '../types';
import { defaultCategories } from '../constants/defaultCategories';
import { updateStreak, createInitialStreak, shouldEarnStreakFreeze } from '../utils/streakCalculator';

const CATEGORIES_KEY = '@categories';
const STREAKS_KEY = '@category_streaks';

interface CategoryStore {
  categories: Category[];
  streaks: CategoryStreak[];
  isLoaded: boolean;
  addCategory: (category: Omit<Category, 'id' | 'sortOrder'>) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (categoryIds: string[]) => void;
  updateStreak: (categoryId: string, resisted: boolean) => { earnedFreeze: boolean };
  getVisibleCategories: () => Category[];
  getCategoryById: (id: string) => Category | undefined;
  getStreakForCategory: (categoryId: string) => CategoryStreak;
  loadCategories: () => Promise<void>;
  resetToDefaults: () => void;
}

export const useCategoryStore = create<CategoryStore>((set, get) => ({
  categories: [],
  streaks: [],
  isLoaded: false,

  addCategory: (categoryData) => {
    set((state) => {
      const newCategory: Category = {
        ...categoryData,
        id: uuidv4(),
        sortOrder: state.categories.length,
      };
      const newCategories = [...state.categories, newCategory];
      AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(newCategories));

      // Create initial streak for new category
      const newStreak = createInitialStreak(newCategory.id);
      const newStreaks = [...state.streaks, newStreak];
      AsyncStorage.setItem(STREAKS_KEY, JSON.stringify(newStreaks));

      return { categories: newCategories, streaks: newStreaks };
    });
  },

  updateCategory: (id, updates) => {
    set((state) => {
      const newCategories = state.categories.map((cat) =>
        cat.id === id ? { ...cat, ...updates } : cat
      );
      AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(newCategories));
      return { categories: newCategories };
    });
  },

  deleteCategory: (id) => {
    set((state) => {
      const newCategories = state.categories.filter((cat) => cat.id !== id);
      const newStreaks = state.streaks.filter((s) => s.categoryId !== id);
      AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(newCategories));
      AsyncStorage.setItem(STREAKS_KEY, JSON.stringify(newStreaks));
      return { categories: newCategories, streaks: newStreaks };
    });
  },

  reorderCategories: (categoryIds) => {
    set((state) => {
      const newCategories = categoryIds
        .map((id, index) => {
          const cat = state.categories.find((c) => c.id === id);
          return cat ? { ...cat, sortOrder: index } : null;
        })
        .filter((c): c is Category => c !== null);
      AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(newCategories));
      return { categories: newCategories };
    });
  },

  updateStreak: (categoryId, resisted) => {
    let earnedFreeze = false;

    set((state) => {
      const existingStreak = state.streaks.find((s) => s.categoryId === categoryId);
      const streak = existingStreak || createInitialStreak(categoryId);
      const previousStreak = streak.currentStreak;

      const updatedStreak = updateStreak({ streak, resisted });

      // Check if we earned a streak freeze
      if (resisted && shouldEarnStreakFreeze(previousStreak, updatedStreak.currentStreak)) {
        earnedFreeze = true;
      }

      const newStreaks = existingStreak
        ? state.streaks.map((s) => (s.categoryId === categoryId ? updatedStreak : s))
        : [...state.streaks, updatedStreak];

      AsyncStorage.setItem(STREAKS_KEY, JSON.stringify(newStreaks));
      return { streaks: newStreaks };
    });

    return { earnedFreeze };
  },

  getVisibleCategories: () => {
    return get()
      .categories.filter((cat) => !cat.isHidden)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  },

  getCategoryById: (id) => {
    return get().categories.find((cat) => cat.id === id);
  },

  getStreakForCategory: (categoryId) => {
    const streak = get().streaks.find((s) => s.categoryId === categoryId);
    return streak || createInitialStreak(categoryId);
  },

  loadCategories: async () => {
    try {
      const [storedCategories, storedStreaks] = await Promise.all([
        AsyncStorage.getItem(CATEGORIES_KEY),
        AsyncStorage.getItem(STREAKS_KEY),
      ]);

      let categories: Category[];
      let streaks: CategoryStreak[];

      if (storedCategories) {
        categories = JSON.parse(storedCategories);
      } else {
        // Initialize with default categories
        categories = defaultCategories.map((cat, index) => ({
          ...cat,
          id: uuidv4(),
          sortOrder: index,
        }));
        await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
      }

      if (storedStreaks) {
        streaks = JSON.parse(storedStreaks);
      } else {
        // Initialize streaks for all categories
        streaks = categories.map((cat) => createInitialStreak(cat.id));
        await AsyncStorage.setItem(STREAKS_KEY, JSON.stringify(streaks));
      }

      set({ categories, streaks, isLoaded: true });
    } catch (error) {
      console.error('Failed to load categories:', error);
      set({ isLoaded: true });
    }
  },

  resetToDefaults: () => {
    const categories = defaultCategories.map((cat, index) => ({
      ...cat,
      id: uuidv4(),
      sortOrder: index,
    }));
    const streaks = categories.map((cat) => createInitialStreak(cat.id));

    AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    AsyncStorage.setItem(STREAKS_KEY, JSON.stringify(streaks));

    set({ categories, streaks });
  },
}));
