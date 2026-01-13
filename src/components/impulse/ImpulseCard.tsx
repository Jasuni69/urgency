import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, borderRadius } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { Impulse, Category } from '../../types';
import { formatCountdown, formatCurrency } from '../../utils/formatters';
import { useCountdown } from '../../hooks/useCountdown';
import { Card } from '../ui';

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
  const { colors } = useTheme();
  const { timeRemaining, isExpired } = useCountdown({
    targetTime: impulse.expiresAt,
    onExpire,
  });

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <View
          style={[
            styles.emojiContainer,
            { backgroundColor: category.color + '20' },
          ]}
        >
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.categoryName, { color: colors.text }]}>
            {category.name}
          </Text>
          {impulse.description && (
            <Text
              style={[styles.description, { color: colors.textSecondary }]}
              numberOfLines={1}
            >
              {impulse.description}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.timerContainer}>
        <Text
          style={[
            styles.timer,
            { color: isExpired ? colors.success : category.color },
          ]}
        >
          {isExpired ? 'Ready!' : formatCountdown(impulse.expiresAt)}
        </Text>
        {isExpired && (
          <Text style={[styles.tapHint, { color: colors.textSecondary }]}>
            Tap to resolve
          </Text>
        )}
      </View>

      {impulse.estimatedCost && impulse.estimatedCost > 0 && (
        <View
          style={[
            styles.costBadge,
            { backgroundColor: colors.surfaceSecondary },
          ]}
        >
          <Text style={[styles.costText, { color: colors.textSecondary }]}>
            {formatCurrency(impulse.estimatedCost)}
          </Text>
        </View>
      )}

      <View
        style={[
          styles.progressBar,
          { backgroundColor: colors.surfaceSecondary },
        ]}
      >
        <View
          style={[
            styles.progressFill,
            {
              backgroundColor: isExpired ? colors.success : category.color,
              width: isExpired
                ? '100%'
                : `${Math.min(100, (1 - timeRemaining / (impulse.expiresAt - impulse.createdAt)) * 100)}%`,
            },
          ]}
        />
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
  headerText: {
    flex: 1,
  },
  categoryName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  description: {
    fontSize: typography.size.sm,
    marginTop: 2,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  timer: {
    fontSize: typography.size.xxxl,
    fontWeight: typography.weight.bold,
    fontVariant: ['tabular-nums'],
  },
  tapHint: {
    fontSize: typography.size.sm,
    marginTop: spacing.xs,
  },
  costBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  costText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
});
