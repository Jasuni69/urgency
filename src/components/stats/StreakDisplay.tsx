import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, borderRadius, colors } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { CategoryStreak, Category } from '../../types';
import { formatStreak } from '../../utils/formatters';
import { Card } from '../ui';

interface StreakDisplayProps {
  streak: CategoryStreak;
  category: Category;
  compact?: boolean;
}

export function StreakDisplay({ streak, category, compact = false }: StreakDisplayProps) {
  const { colors: themeColors } = useTheme();

  if (compact) {
    return (
      <View style={styles.compactContainer}>
        <Text style={styles.compactEmoji}>{category.emoji}</Text>
        <View style={styles.compactInfo}>
          <Text style={[styles.compactStreak, { color: themeColors.text }]}>
            {streak.currentStreak}
          </Text>
          <Text style={[styles.compactLabel, { color: themeColors.textTertiary }]}>
            days
          </Text>
        </View>
      </View>
    );
  }

  return (
    <Card variant="outlined" padding="md" style={styles.card}>
      <View style={styles.header}>
        <View
          style={[
            styles.emojiContainer,
            { backgroundColor: category.color + '20' },
          ]}
        >
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.name, { color: themeColors.text }]}>
            {category.name}
          </Text>
          <Text style={[styles.streakText, { color: themeColors.textSecondary }]}>
            {formatStreak(streak.currentStreak)}
          </Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: category.color }]}>
            {streak.currentStreak}
          </Text>
          <Text style={[styles.statLabel, { color: themeColors.textTertiary }]}>
            Current
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: themeColors.textSecondary }]}>
            {streak.longestStreak}
          </Text>
          <Text style={[styles.statLabel, { color: themeColors.textTertiary }]}>
            Best
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  emojiContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  emoji: {
    fontSize: 22,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  streakText: {
    fontSize: typography.size.sm,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.light.border,
    marginHorizontal: spacing.md,
  },
  statValue: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  statLabel: {
    fontSize: typography.size.xs,
  },
  compactContainer: {
    alignItems: 'center',
    padding: spacing.sm,
  },
  compactEmoji: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  compactInfo: {
    alignItems: 'center',
  },
  compactStreak: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  compactLabel: {
    fontSize: typography.size.xs,
  },
});
