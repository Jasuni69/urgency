import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { spacing, typography, borderRadius, gradients, colors } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { Impulse, Category } from '../../types';
import { formatCountdown, formatCurrency } from '../../utils/formatters';
import { useCountdown } from '../../hooks/useCountdown';
import { Card, ProgressBar } from '../ui';

interface ImpulseCardProps {
  impulse: Impulse;
  category: Category;
  onPress: () => void;
  onExpire?: () => void;
}

export function ImpulseCard({
  impulse,
  category,
  onPress,
  onExpire,
}: ImpulseCardProps) {
  const { colors: themeColors } = useTheme();
  const { timeRemaining, isExpired } = useCountdown({
    targetTime: impulse.expiresAt,
    onExpire,
  });

  const progress = isExpired 
    ? 1 
    : Math.min(1, Math.max(0, 1 - timeRemaining / (impulse.expiresAt - impulse.createdAt)));

  return (
    <Card 
      onPress={onPress} 
      style={styles.card}
      active={isExpired}
      activeGradient={gradients.success}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.emojiContainer,
            { backgroundColor: category.color + '30' },
          ]}
        >
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.categoryName, { color: themeColors.text }]}>
            {category.name}
          </Text>
          {impulse.description && (
            <Text
              style={[styles.description, { color: themeColors.textSecondary }]}
              numberOfLines={1}
            >
              {impulse.description}
            </Text>
          )}
        </View>

        {impulse.estimatedCost && impulse.estimatedCost > 0 && (
          <View
            style={[
              styles.costBadge,
              { backgroundColor: themeColors.surfaceSecondary },
            ]}
          >
            <Text style={[styles.costText, { color: themeColors.textSecondary }]}>
              {formatCurrency(impulse.estimatedCost)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.timerContainer}>
        <Text
          style={[
            styles.timer,
            { color: isExpired ? colors.success : colors.accent1 },
          ]}
        >
          {isExpired ? 'READY!' : formatCountdown(impulse.expiresAt)}
        </Text>
        {isExpired && (
          <Text style={[styles.tapHint, { color: colors.success }]}>
            Tap to resolve
          </Text>
        )}
      </View>

      <ProgressBar
        progress={progress}
        height={6}
        gradient={isExpired ? gradients.success : undefined}
        color={isExpired ? undefined : category.color}
      />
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
    marginBottom: spacing.lg,
  },
  emojiContainer: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  emoji: {
    fontSize: 26,
  },
  headerText: {
    flex: 1,
  },
  categoryName: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
  },
  description: {
    fontSize: typography.size.sm,
    marginTop: 2,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  timer: {
    fontSize: typography.size.display,
    fontWeight: typography.weight.extrabold,
    fontVariant: ['tabular-nums'],
    letterSpacing: 1,
  },
  tapHint: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
    marginTop: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  costBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  costText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
});
