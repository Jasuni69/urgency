import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { spacing, typography, borderRadius, colors, gradients } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { Impulse, Category, XPCalculation } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { Modal, Button } from '../ui';
import { ResistSuccess } from './ResistSuccess';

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
  const [showCelebration, setShowCelebration] = useState(false);

  if (!impulse || !category) return null;

  const handleResist = () => {
    setShowCelebration(true);
  };

  const handleCelebrationComplete = () => {
    setShowCelebration(false);
    onResist();
  };

  return (
    <>
      <Modal visible={visible && !showCelebration} onClose={onClose} dismissable>
        <View style={styles.container}>
          <View
            style={[
              styles.emojiContainer,
              { backgroundColor: category.color + '30' },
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

          {xpCalculation && (
            <LinearGradient
              colors={gradients.xp}
              start={gradients.horizontal.start}
              end={gradients.horizontal.end}
              style={styles.xpPreview}
            >
              <Text style={styles.xpPreviewText}>
                Resist to earn +{xpCalculation.totalXP} XP
              </Text>
            </LinearGradient>
          )}

          <View style={styles.buttons}>
            <Button
              title="I Resisted"
              onPress={handleResist}
              variant="success"
              size="lg"
              fullWidth
            />
            <Button
              title="Enjoyed It"
              onPress={onIndulge}
              variant="secondary"
              size="lg"
              fullWidth
            />
          </View>

          {impulse.estimatedCost && impulse.estimatedCost > 0 && (
            <Text style={[styles.savingsHint, { color: themeColors.textTertiary }]}>
              Resist to save {formatCurrency(impulse.estimatedCost)}
            </Text>
          )}
        </View>
      </Modal>

      <ResistSuccess
        visible={showCelebration}
        xpEarned={xpCalculation?.totalXP || 0}
        onComplete={handleCelebrationComplete}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  emojiContainer: {
    width: 88,
    height: 88,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  emoji: {
    fontSize: 44,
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    marginBottom: spacing.xl,
  },
  xpPreviewText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: '#FFFFFF',
  },
  buttons: {
    width: '100%',
    gap: spacing.md,
  },
  savingsHint: {
    fontSize: typography.size.sm,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
});
