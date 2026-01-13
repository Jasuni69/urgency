import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, colors } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { formatXP } from '../../utils/formatters';
import { getLevelProgress, getXPForNextLevel, getLevelTitle } from '../../constants/xpTable';
import { ProgressBar } from '../ui';

interface XPBarProps {
  totalXP: number;
  level: number;
  compact?: boolean;
}

export function XPBar({ totalXP, level, compact = false }: XPBarProps) {
  const { colors: themeColors } = useTheme();
  const progress = getLevelProgress(totalXP);
  const xpToNext = getXPForNextLevel(totalXP);
  const title = getLevelTitle(level);

  if (compact) {
    return (
      <View style={styles.compactContainer}>
        <View style={styles.compactHeader}>
          <Text style={[styles.compactLevel, { color: colors.primary }]}>
            Lv.{level}
          </Text>
          <Text style={[styles.compactXP, { color: themeColors.textSecondary }]}>
            {formatXP(totalXP)} XP
          </Text>
        </View>
        <ProgressBar progress={progress} height={4} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.levelInfo}>
          <Text style={[styles.level, { color: themeColors.text }]}>
            Level {level}
          </Text>
          <Text style={[styles.title, { color: colors.primary }]}>{title}</Text>
        </View>
        <View style={styles.xpInfo}>
          <Text style={[styles.xp, { color: themeColors.text }]}>
            {formatXP(totalXP)} XP
          </Text>
          {xpToNext > 0 && (
            <Text style={[styles.xpToNext, { color: themeColors.textSecondary }]}>
              {formatXP(xpToNext)} to next
            </Text>
          )}
        </View>
      </View>
      <ProgressBar progress={progress} height={12} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: spacing.sm,
  },
  levelInfo: {},
  level: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  title: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  xpInfo: {
    alignItems: 'flex-end',
  },
  xp: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  xpToNext: {
    fontSize: typography.size.xs,
  },
  compactContainer: {
    width: '100%',
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  compactLevel: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
  },
  compactXP: {
    fontSize: typography.size.xs,
  },
});
