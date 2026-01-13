import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../src/hooks/useTheme';
import { useStatsStore } from '../../src/stores/statsStore';
import { useCategoryStore } from '../../src/stores/categoryStore';
import { useImpulseStore } from '../../src/stores/impulseStore';
import { spacing, typography, colors } from '../../src/constants/theme';
import { XPBar, StatCard, StreakDisplay } from '../../src/components/stats';
import { Card } from '../../src/components/ui';
import { formatCurrency } from '../../src/utils/formatters';

export default function StatsScreen() {
  const { colors: themeColors } = useTheme();
  const stats = useStatsStore((state) => state.stats);
  const categories = useCategoryStore((state) => state.categories);
  const streaks = useCategoryStore((state) => state.streaks);
  const impulses = useImpulseStore((state) => state.impulses);

  const visibleCategories = categories.filter((c) => !c.isHidden);
  const categoriesWithStreaks = visibleCategories
    .map((category) => ({
      category,
      streak: streaks.find((s) => s.categoryId === category.id) || {
        categoryId: category.id,
        currentStreak: 0,
        longestStreak: 0,
      },
    }))
    .filter((c) => c.streak.currentStreak > 0 || c.streak.longestStreak > 0)
    .sort((a, b) => b.streak.currentStreak - a.streak.currentStreak);

  const totalActive = impulses.filter((i) => i.status === 'active').length;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: themeColors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card style={styles.xpCard}>
        <XPBar totalXP={stats.totalXP} level={stats.level} />
      </Card>

      <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
        Lifetime Stats
      </Text>

      <View style={styles.statsGrid}>
        <StatCard
          label="Resisted"
          value={stats.lifetimeResisted}
          icon="💪"
          color={colors.success}
        />
        <StatCard
          label="Indulged"
          value={stats.lifetimeIndulged}
          icon="🍰"
          color={themeColors.textSecondary}
        />
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          label="Money Saved"
          value={formatCurrency(stats.moneySaved)}
          icon="💰"
          color={colors.success}
        />
        <StatCard
          label="Streak Freezes"
          value={stats.streakFreezes}
          icon="❄️"
          color={colors.primary}
        />
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          label="Active"
          value={totalActive}
          icon="⏳"
          color={colors.warning}
        />
        <StatCard
          label="Total XP"
          value={stats.totalXP.toLocaleString()}
          icon="⭐"
          color={colors.primary}
        />
      </View>

      {categoriesWithStreaks.length > 0 && (
        <>
          <Text
            style={[styles.sectionTitle, { color: themeColors.textSecondary }]}
          >
            Category Streaks
          </Text>

          {categoriesWithStreaks.map(({ category, streak }) => (
            <StreakDisplay
              key={category.id}
              category={category}
              streak={streak}
            />
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  xpCard: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});
