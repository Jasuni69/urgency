import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { useTheme } from '../../src/hooks/useTheme';
import { useImpulseStore } from '../../src/stores/impulseStore';
import { useCategoryStore } from '../../src/stores/categoryStore';
import { useStatsStore } from '../../src/stores/statsStore';
import { spacing, typography, borderRadius, colors } from '../../src/constants/theme';
import { ImpulseCard } from '../../src/components/impulse';
import { XPBar } from '../../src/components/stats';

export default function HomeScreen() {
  const { colors: themeColors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [, forceUpdate] = useState({});

  const impulses = useImpulseStore((state) => state.impulses);
  const getActiveImpulses = useImpulseStore((state) => state.getActiveImpulses);
  const getCategoryById = useCategoryStore((state) => state.getCategoryById);
  const stats = useStatsStore((state) => state.stats);

  const activeImpulses = getActiveImpulses().sort(
    (a, b) => a.expiresAt - b.expiresAt
  );

  // Force re-render every second to update timers
  useFocusEffect(
    useCallback(() => {
      const interval = setInterval(() => {
        forceUpdate({});
      }, 1000);
      return () => clearInterval(interval);
    }, [])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  const handleAddImpulse = () => {
    router.push('/add-impulse');
  };

  const handleImpulsePress = (impulseId: string) => {
    router.push(`/resolve?id=${impulseId}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <XPBar totalXP={stats.totalXP} level={stats.level} compact />
        </View>

        {activeImpulses.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🧘</Text>
            <Text style={[styles.emptyTitle, { color: themeColors.text }]}>
              All clear!
            </Text>
            <Text
              style={[styles.emptySubtitle, { color: themeColors.textSecondary }]}
            >
              No active impulses. Feeling a craving? Log it to start the timer.
            </Text>
          </View>
        ) : (
          <View style={styles.impulseList}>
            <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
              Active Impulses ({activeImpulses.length})
            </Text>
            {activeImpulses.map((impulse) => {
              const category = getCategoryById(impulse.categoryId);
              if (!category) return null;
              return (
                <ImpulseCard
                  key={impulse.id}
                  impulse={impulse}
                  category={category}
                  onPress={() => handleImpulsePress(impulse.id)}
                />
              );
            })}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={handleAddImpulse}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: 100,
  },
  header: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  impulseList: {},
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl * 2,
    paddingHorizontal: spacing.xl,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: typography.size.md,
    textAlign: 'center',
    lineHeight: 24,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
