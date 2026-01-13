import React, { useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { spacing, typography, borderRadius, colors } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { Impulse, Category, XPCalculation } from '../../types';
import { formatCurrency, formatXP } from '../../utils/formatters';
import { formatXPBreakdown } from '../../utils/xpCalculator';
import { Modal, Button } from '../ui';

interface ResolveModalProps {
  visible: boolean;
  onClose: () => void;
  impulse: Impulse | null;
  category: Category | null;
  xpCalculation: XPCalculation | null;
  onResist: () => void;
  onIndulge: () => void;
}

export function ResolveModal({
  visible,
  onClose,
  impulse,
  category,
  xpCalculation,
  onResist,
  onIndulge,
}: ResolveModalProps) {
  const { colors: themeColors } = useTheme();
  const [showXPBreakdown, setShowXPBreakdown] = useState(false);

  if (!impulse || !category) return null;

  const handleResist = () => {
    setShowXPBreakdown(true);
    setTimeout(() => {
      onResist();
      setShowXPBreakdown(false);
    }, 1500);
  };

  return (
    <Modal visible={visible} onClose={onClose} dismissable={!showXPBreakdown}>
      <View style={styles.container}>
        <View
          style={[
            styles.emojiContainer,
            { backgroundColor: category.color + '20' },
          ]}
        >
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>

        <Text style={[styles.title, { color: themeColors.text }]}>
          Still want it?
        </Text>

        <Text style={[styles.subtitle, { color: themeColors.textSecondary }]}>
          {category.name}
          {impulse.description ? `: ${impulse.description}` : ''}
        </Text>

        {showXPBreakdown && xpCalculation ? (
          <View style={styles.xpContainer}>
            <Text style={[styles.xpTotal, { color: colors.success }]}>
              +{xpCalculation.totalXP} XP
            </Text>
            <View style={styles.xpBreakdown}>
              {formatXPBreakdown(xpCalculation).map((line, index) => (
                <Text
                  key={index}
                  style={[styles.xpLine, { color: themeColors.textSecondary }]}
                >
                  {line}
                </Text>
              ))}
            </View>
          </View>
        ) : (
          <>
            {xpCalculation && (
              <View
                style={[
                  styles.xpPreview,
                  { backgroundColor: themeColors.surfaceSecondary },
                ]}
              >
                <Text style={[styles.xpPreviewText, { color: colors.success }]}>
                  Resist to earn +{xpCalculation.totalXP} XP
                </Text>
              </View>
            )}

            <View style={styles.buttons}>
              <Button
                title="I Resisted"
                onPress={handleResist}
                variant="primary"
                size="lg"
                fullWidth
                style={{ ...styles.button, backgroundColor: colors.success }}
              />
              <Button
                title="Enjoyed It"
                onPress={onIndulge}
                variant="secondary"
                size="lg"
                fullWidth
                style={styles.button}
              />
            </View>

            {impulse.estimatedCost && impulse.estimatedCost > 0 && (
              <Text style={[styles.savingsHint, { color: themeColors.textTertiary }]}>
                Resist to save {formatCurrency(impulse.estimatedCost)}
              </Text>
            )}
          </>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  emojiContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  emoji: {
    fontSize: 40,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.size.md,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  xpPreview: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.lg,
  },
  xpPreviewText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  buttons: {
    width: '100%',
    gap: spacing.md,
  },
  button: {
    marginBottom: 0,
  },
  savingsHint: {
    fontSize: typography.size.sm,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  xpContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  xpTotal: {
    fontSize: typography.size.display,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.md,
  },
  xpBreakdown: {
    alignItems: 'center',
  },
  xpLine: {
    fontSize: typography.size.sm,
    marginVertical: 2,
  },
});
