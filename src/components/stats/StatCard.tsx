import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, borderRadius } from '../../constants/theme';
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
  const { colors } = useTheme();

  return (
    <Card variant="outlined" padding="md" style={styles.card}>
      {icon && (
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: (color || colors.primary) + '20' },
          ]}
        >
          <Text style={styles.icon}>{icon}</Text>
        </View>
      )}
      <Text
        style={[
          styles.value,
          { color: color || colors.text },
        ]}
      >
        {value}
      </Text>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, { color: colors.textTertiary }]}>
          {subtitle}
        </Text>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    minWidth: 100,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  icon: {
    fontSize: 18,
  },
  value: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: typography.size.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.size.xs,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
