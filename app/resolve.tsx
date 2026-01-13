import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../src/hooks/useTheme';
import { useImpulseStore } from '../src/stores/impulseStore';
import { useCategoryStore } from '../src/stores/categoryStore';
import { useStatsStore } from '../src/stores/statsStore';
import { useNotifications } from '../src/hooks/useNotifications';
import { spacing, typography, borderRadius, colors } from '../src/constants/theme';
import { Button } from '../src/components/ui';
import { calculateXP, formatXPBreakdown } from '../src/utils/xpCalculator';
import { XPCalculation } from '../src/types';

export default function ResolveScreen() {
  const { colors: themeColors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();

  const getImpulseById = useImpulseStore((state) => state.getImpulseById);
  const resolveImpulse = useImpulseStore((state) => state.resolveImpulse);
  const getCategoryById = useCategoryStore((state) => state.getCategoryById);
  const getStreakForCategory = useCategoryStore((state) => state.getStreakForCategory);
  const updateStreak = useCategoryStore((state) => state.updateStreak);
  const { addXP, recordResist, recordIndulge, earnStreakFreeze } = useStatsStore();
  const { sendLevelUpNotification, sendStreakNotification, cancelNotification } =
    useNotifications();

  const impulse = id ? getImpulseById(id) : null;
  const category = impulse ? getCategoryById(impulse.categoryId) : null;
  const streak = category ? getStreakForCategory(category.id) : null;

  const [showResult, setShowResult] = useState(false);
  const [xpEarned, setXpEarned] = useState<XPCalculation | null>(null);
  const [resultType, setResultType] = useState<'resisted' | 'indulged'>('resisted');

  if (!impulse || !category) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: themeColors.background }]}
      >
        <View style={styles.centered}>
          <Text style={[styles.errorText, { color: themeColors.text }]}>
            Impulse not found
          </Text>
          <Button title="Go Back" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const timerMinutes = Math.round(
    (impulse.expiresAt - impulse.createdAt) / (60 * 1000)
  );

  const handleResist = async () => {
    // Calculate XP
    const xpCalc = calculateXP({
      category,
      timerMinutes,
      streakDays: streak?.currentStreak || 0,
    });

    // Resolve the impulse
    resolveImpulse(impulse.id, 'resisted');

    // Update streak
    const { earnedFreeze } = updateStreak(category.id, true);

    // Add XP and check for level up
    const { leveledUp, newLevel } = addXP(xpCalc.totalXP);

    // Record resist stats
    recordResist(impulse.estimatedCost);

    // Earn streak freeze if applicable
    if (earnedFreeze) {
      earnStreakFreeze();
    }

    // Send notifications
    if (leveledUp) {
      sendLevelUpNotification(newLevel);
    }

    // Cancel the scheduled notification
    await cancelNotification(`impulse-${impulse.id}`);

    // Show result
    setXpEarned(xpCalc);
    setResultType('resisted');
    setShowResult(true);
  };

  const handleIndulge = async () => {
    // Resolve the impulse
    resolveImpulse(impulse.id, 'indulged');

    // Update streak (reset)
    updateStreak(category.id, false);

    // Record indulge stats
    recordIndulge();

    // Cancel the scheduled notification
    await cancelNotification(`impulse-${impulse.id}`);

    // Show result
    setResultType('indulged');
    setShowResult(true);
  };

  const handleDone = () => {
    router.back();
  };

  if (showResult) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: themeColors.background }]}
      >
        <View style={styles.resultContainer}>
          {resultType === 'resisted' ? (
            <>
              <Text style={styles.resultEmoji}>🎉</Text>
              <Text style={[styles.resultTitle, { color: themeColors.text }]}>
                Amazing!
              </Text>
              <Text
                style={[styles.resultSubtitle, { color: themeColors.textSecondary }]}
              >
                You resisted the impulse
              </Text>

              {xpEarned && (
                <View style={styles.xpContainer}>
                  <Text style={[styles.xpTotal, { color: colors.success }]}>
                    +{xpEarned.totalXP} XP
                  </Text>
                  <View style={styles.xpBreakdown}>
                    {formatXPBreakdown(xpEarned).map((line, index) => (
                      <Text
                        key={index}
                        style={[styles.xpLine, { color: themeColors.textSecondary }]}
                      >
                        {line}
                      </Text>
                    ))}
                  </View>
                </View>
              )}
            </>
          ) : (
            <>
              <Text style={styles.resultEmoji}>👍</Text>
              <Text style={[styles.resultTitle, { color: themeColors.text }]}>
                No worries
              </Text>
              <Text
                style={[styles.resultSubtitle, { color: themeColors.textSecondary }]}
              >
                Enjoy it mindfully. Tomorrow's a new day!
              </Text>
            </>
          )}

          <Button
            title="Done"
            onPress={handleDone}
            size="lg"
            fullWidth
            style={styles.doneButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      <View style={styles.content}>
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

        <Text style={[styles.categoryName, { color: category.color }]}>
          {category.name}
        </Text>

        {impulse.description && (
          <Text style={[styles.description, { color: themeColors.textSecondary }]}>
            {impulse.description}
          </Text>
        )}

        <View
          style={[styles.xpPreview, { backgroundColor: themeColors.surfaceSecondary }]}
        >
          <Text style={[styles.xpPreviewText, { color: colors.success }]}>
            Resist to earn +
            {
              calculateXP({
                category,
                timerMinutes,
                streakDays: streak?.currentStreak || 0,
              }).totalXP
            }{' '}
            XP
          </Text>
        </View>

        <View style={styles.buttons}>
          <Button
            title="I Resisted"
            onPress={handleResist}
            size="lg"
            fullWidth
            style={{ backgroundColor: colors.success }}
          />
          <Button
            title="Enjoyed It"
            onPress={handleIndulge}
            variant="secondary"
            size="lg"
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  errorText: {
    fontSize: typography.size.lg,
    marginBottom: spacing.lg,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  emojiContainer: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  emoji: {
    fontSize: 50,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  categoryName: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: typography.size.md,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  xpPreview: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xl,
  },
  xpPreviewText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
  },
  buttons: {
    width: '100%',
    gap: spacing.md,
  },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  resultEmoji: {
    fontSize: 80,
    marginBottom: spacing.lg,
  },
  resultTitle: {
    fontSize: typography.size.xxxl,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  resultSubtitle: {
    fontSize: typography.size.lg,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  xpContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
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
  doneButton: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.lg,
    right: spacing.lg,
  },
});
