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
  const isActive = streak.currentStreak > 0;

  if (compact) {
    return (
      <View style={styles.compactContainer}>
        <Text style={styles.compactEmoji}>{category.emoji}</Text>
        <View style={styles.compactInfo}>
          <Text style={[styles.compactStreak, { color: isActive ? category.color : themeColors.textTertiary }]}>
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
            { backgroundColor: category.color + '30' },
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
        {isActive && streak.currentStreak >= 3 && (
          <Text style={styles.fireEmoji}>🔥</Text>
        )}
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: isActive ? category.color : themeColors.textTertiary }]}>
            {streak.currentStreak}
          </Text>
          <Text style={[styles.statLabel, { color: themeColors.textTertiary }]}>
            Current
          </Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: themeColors.border }]} />
        <View style={styles.stat}>
          <Text style={[styles.statValue, { color: themeColors.textSecondary }]}>
            {streak.longestStreak}
          </Text>
          <Text style={[styles.statLabel, { color: themeColors.textTertiary }]}>
            Best
          </Text>
        </View>
      </View>

      {/* Accent line */}
      <View style={[styles.accentLine, { backgroundColor: category.color }]} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  emojiContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  emoji: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  streakText: {
    fontSize: typography.size.sm,
  },
  fireEmoji: {
    fontSize: 24,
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
    height: 36,
    marginHorizontal: spacing.md,
  },
  statValue: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.extrabold,
  },
  statLabel: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  accentLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  compactContainer: {
    alignItems: 'center',
    padding: spacing.sm,
  },
  compactEmoji: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  compactInfo: {
    alignItems: 'center',
  },
  compactStreak: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.extrabold,
  },
  compactLabel: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
  },
});
