import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, colors, gradients } from '../../constants/theme';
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
  const { colors: themeColors } = useTheme();
  const now = Date.now();
  const isExpired = now >= expiresAt;
  const progress = getTimerProgress(createdAt, expiresAt, now);
  
  // Low time warning - less than 20% remaining
  const isLowTime = !isExpired && progress > 0.8;

  const sizeStyles = {
    sm: {
      fontSize: typography.size.md,
    },
    md: {
      fontSize: typography.size.xl,
    },
    lg: {
      fontSize: typography.size.xxxl,
    },
  };

  // Color logic: expired = green, low time = warning, normal = accent or provided color
  const textColor = isExpired 
    ? colors.success 
    : isLowTime 
      ? colors.warning 
      : color || colors.accent1;

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.time,
          {
            fontSize: sizeStyles[size].fontSize,
            color: textColor,
          },
        ]}
      >
        {formatCountdown(expiresAt, now)}
      </Text>
      {showProgress && (
        <ProgressBar
          progress={progress}
          height={size === 'sm' ? 4 : size === 'md' ? 6 : 8}
          gradient={isExpired ? gradients.success : undefined}
          color={isExpired ? undefined : textColor}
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
    fontWeight: typography.weight.extrabold,
    fontVariant: ['tabular-nums'],
    letterSpacing: 0.5,
  },
  progress: {
    marginTop: spacing.sm,
    width: '100%',
  },
});
