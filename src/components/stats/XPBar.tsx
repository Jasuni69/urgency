import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { spacing, typography, colors, gradients, borderRadius } from '../../constants/theme';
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
          <LinearGradient
            colors={gradients.xp}
            start={gradients.horizontal.start}
            end={gradients.horizontal.end}
            style={styles.levelBadge}
          >
            <Text style={styles.levelBadgeText}>Lv.{level}</Text>
          </LinearGradient>
          <Text style={[styles.compactXP, { color: themeColors.textSecondary }]}>
            {formatXP(totalXP)} XP
          </Text>
        </View>
        <ProgressBar progress={progress} height={4} gradient={gradients.xp} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.levelInfo}>
          <View style={styles.levelRow}>
            <LinearGradient
              colors={gradients.xp}
              start={gradients.horizontal.start}
              end={gradients.horizontal.end}
              style={styles.levelBadgeLarge}
            >
              <Text style={styles.levelBadgeLargeText}>{level}</Text>
            </LinearGradient>
            <View style={styles.levelTextContainer}>
              <Text style={[styles.level, { color: themeColors.text }]}>
                Level {level}
              </Text>
              <Text style={[styles.title, { color: colors.accent1 }]}>{title}</Text>
            </View>
          </View>
        </View>
        <View style={styles.xpInfo}>
          <Text style={[styles.xp, { color: themeColors.text }]}>
            {formatXP(totalXP)}
          </Text>
          <Text style={[styles.xpLabel, { color: colors.accent1 }]}>XP</Text>
          {xpToNext > 0 && (
            <Text style={[styles.xpToNext, { color: themeColors.textSecondary }]}>
              {formatXP(xpToNext)} to next
            </Text>
          )}
        </View>
      </View>
      <ProgressBar progress={progress} height={12} gradient={gradients.xp} />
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
    marginBottom: spacing.md,
  },
  levelInfo: {},
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelBadgeLarge: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  levelBadgeLargeText: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.extrabold,
    color: '#FFFFFF',
  },
  levelTextContainer: {},
  level: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  title: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
  xpInfo: {
    alignItems: 'flex-end',
  },
  xp: {
    fontSize: typography.size.xxxl,
    fontWeight: typography.weight.extrabold,
  },
  xpLabel: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    marginTop: -4,
  },
  xpToNext: {
    fontSize: typography.size.xs,
    marginTop: spacing.xs,
  },
  compactContainer: {
    width: '100%',
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  levelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  levelBadgeText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    color: '#FFFFFF',
  },
  compactXP: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
});
