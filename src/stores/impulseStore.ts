import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import { Impulse, ImpulseStatus } from '../types';

const STORAGE_KEY = '@impulses';

interface ImpulseStore {
  impulses: Impulse[];
  isLoaded: boolean;
  addImpulse: (impulse: Omit<Impulse, 'id' | 'createdAt' | 'status'>) => Impulse;
  resolveImpulse: (id: string, status: 'resisted' | 'indulged') => Impulse | undefined;
  expireImpulse: (id: string) => void;
  deleteImpulse: (id: string) => void;
  getActiveImpulses: () => Impulse[];
  getImpulsesByCategory: (categoryId: string) => Impulse[];
  getImpulseById: (id: string) => Impulse | undefined;
  loadImpulses: () => Promise<void>;
}

export const useImpulseStore = create<ImpulseStore>((set, get) => ({
  impulses: [],
  isLoaded: false,

  addImpulse: (impulseData) => {
    const newImpulse: Impulse = {
      ...impulseData,
      id: uuidv4(),
      createdAt: Date.now(),
      status: 'active',
    };

    set((state) => {
      const newImpulses = [...state.impulses, newImpulse];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newImpulses));
      return { impulses: newImpulses };
    });

    return newImpulse;
  },

  resolveImpulse: (id, status) => {
    let resolvedImpulse: Impulse | undefined;

    set((state) => {
      const newImpulses = state.impulses.map((impulse) => {
        if (impulse.id === id && impulse.status === 'active') {
          resolvedImpulse = {
            ...impulse,
            status,
            resolvedAt: Date.now(),
          };
          return resolvedImpulse;
        }
        return impulse;
      });
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newImpulses));
      return { impulses: newImpulses };
    });

    return resolvedImpulse;
  },

  expireImpulse: (id) => {
    set((state) => {
      const newImpulses = state.impulses.map((impulse) => {
        if (impulse.id === id && impulse.status === 'active') {
          return {
            ...impulse,
            status: 'expired' as ImpulseStatus,
            resolvedAt: Date.now(),
          };
        }
        return impulse;
      });
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newImpulses));
      return { impulses: newImpulses };
    });
  },

  deleteImpulse: (id) => {
    set((state) => {
      const newImpulses = state.impulses.filter((impulse) => impulse.id !== id);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newImpulses));
      return { impulses: newImpulses };
    });
  },

  getActiveImpulses: () => {
    return get().impulses.filter((impulse) => impulse.status === 'active');
  },

  getImpulsesByCategory: (categoryId) => {
    return get().impulses.filter((impulse) => impulse.categoryId === categoryId);
  },

  getImpulseById: (id) => {
    return get().impulses.find((impulse) => impulse.id === id);
  },

  loadImpulses: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const impulses = JSON.parse(stored) as Impulse[];
        set({ impulses, isLoaded: true });
      } else {
        set({ isLoaded: true });
      }
    } catch (error) {
      console.error('Failed to load impulses:', error);
      set({ isLoaded: true });
    }
  },
}));
