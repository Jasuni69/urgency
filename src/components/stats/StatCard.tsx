import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, borderRadius, colors } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { Card } from '../ui';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: string;
  color?: string;
  subtitle?: string;
}

export function StatCard({ label, value, icon, color, subtitle }: StatCardProps) {
  const { colors: themeColors } = useTheme();
  const accentColor = color || colors.primary;

  return (
    <Card variant="outlined" padding="md" style={styles.card}>
      {icon && (
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: accentColor + '30' },
          ]}
        >
          <Text style={styles.icon}>{icon}</Text>
        </View>
      )}
      <Text
        style={[
          styles.value,
          { color: accentColor },
        ]}
      >
        {value}
      </Text>
      <Text style={[styles.label, { color: themeColors.textSecondary }]}>{label}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, { color: themeColors.textTertiary }]}>
          {subtitle}
        </Text>
      )}
      {/* Accent line at bottom */}
      <View style={[styles.accentLine, { backgroundColor: accentColor }]} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    minWidth: 100,
    overflow: 'hidden',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  icon: {
    fontSize: 22,
  },
  value: {
    fontSize: typography.size.xxxl,
    fontWeight: typography.weight.extrabold,
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.size.xs,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  accentLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
  },
});
