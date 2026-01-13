import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { formatCountdown, getTimerProgress } from '../../utils/formatters';
import { ProgressBar } from '../ui';

interface TimerDisplayProps {
  createdAt: number;
  expiresAt: number;
  size?: 'sm' | 'md' | 'lg';
  showProgress?: boolean;
  color?: string;
}

export function TimerDisplay({
  createdAt,
  expiresAt,
  size = 'md',
  showProgress = true,
  color,
}: TimerDisplayProps) {
  const { colors } = useTheme();
  const now = Date.now();
  const isExpired = now >= expiresAt;
  const progress = getTimerProgress(createdAt, expiresAt, now);

  const sizeStyles = {
    sm: {
      fontSize: typography.size.sm,
    },
    md: {
      fontSize: typography.size.lg,
    },
    lg: {
      fontSize: typography.size.xxl,
    },
  };

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.time,
          {
            fontSize: sizeStyles[size].fontSize,
            color: isExpired ? colors.success : color || colors.text,
          },
        ]}
      >
        {formatCountdown(expiresAt, now)}
      </Text>
      {showProgress && (
        <ProgressBar
          progress={progress}
          height={size === 'sm' ? 4 : size === 'md' ? 6 : 8}
          color={isExpired ? colors.success : color}
          style={styles.progress}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  time: {
    fontWeight: typography.weight.bold,
    fontVariant: ['tabular-nums'],
  },
  progress: {
    marginTop: spacing.sm,
    width: '100%',
  },
});
