import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../src/hooks/useTheme';
import { useImpulseStore } from '../src/stores/impulseStore';
import { useCategoryStore } from '../src/stores/categoryStore';
import { useNotifications } from '../src/hooks/useNotifications';
import { spacing, typography, borderRadius, colors } from '../src/constants/theme';
import { CategoryPicker } from '../src/components/categories';
import { Button, Card } from '../src/components/ui';
import { Category } from '../src/types';
import { formatDuration, formatCategoryTimer } from '../src/utils/formatters';
import { previewXP } from '../src/utils/xpCalculator';

export default function AddImpulseScreen() {
  const { colors: themeColors } = useTheme();
  const getVisibleCategories = useCategoryStore((state) => state.getVisibleCategories);
  const addImpulse = useImpulseStore((state) => state.addImpulse);
  const { scheduleImpulseNotification } = useNotifications();

  const categories = getVisibleCategories();

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [reason, setReason] = useState('');
  const [customTimerMinutes, setCustomTimerMinutes] = useState<number | null>(null);

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setCustomTimerMinutes(null);
  };

  const handleSubmit = async () => {
    if (!selectedCategory) return;

    const timerMinutes = customTimerMinutes ?? selectedCategory.defaultTimerMinutes;
    const expiresAt = Date.now() + timerMinutes * 60 * 1000;

    const impulse = addImpulse({
      categoryId: selectedCategory.id,
      description: description.trim() || undefined,
      estimatedCost: estimatedCost ? parseFloat(estimatedCost) : undefined,
      reason: reason.trim() || undefined,
      expiresAt,
    });

    // Schedule notification
    await scheduleImpulseNotification(
      impulse.id,
      selectedCategory.name,
      impulse.expiresAt
    );

    router.back();
  };

  const timerMinutes = customTimerMinutes ?? selectedCategory?.defaultTimerMinutes ?? 0;
  const xpPreview = selectedCategory ? previewXP(selectedCategory, timerMinutes) : 0;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: themeColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
          What are you craving?
        </Text>

        <CategoryPicker
          categories={categories}
          selectedId={selectedCategory?.id}
          onSelect={handleCategorySelect}
        />

        {selectedCategory && (
          <>
            <Text
              style={[
                styles.sectionTitle,
                { color: themeColors.textSecondary, marginTop: spacing.xl },
              ]}
            >
              Details (Optional)
            </Text>

            <Card variant="outlined" style={styles.formCard}>
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: themeColors.text }]}>
                  Description
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: themeColors.surfaceSecondary,
                      color: themeColors.text,
                    },
                  ]}
                  placeholder="e.g., That new gadget on Amazon..."
                  placeholderTextColor={themeColors.textTertiary}
                  value={description}
                  onChangeText={setDescription}
                  multiline
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: themeColors.text }]}>
                  Estimated Cost
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: themeColors.surfaceSecondary,
                      color: themeColors.text,
                    },
                  ]}
                  placeholder="e.g., 29.99"
                  placeholderTextColor={themeColors.textTertiary}
                  value={estimatedCost}
                  onChangeText={setEstimatedCost}
                  keyboardType="decimal-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: themeColors.text }]}>
                  Why do you want it?
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: themeColors.surfaceSecondary,
                      color: themeColors.text,
                    },
                  ]}
                  placeholder="e.g., Bored, stressed, saw an ad..."
                  placeholderTextColor={themeColors.textTertiary}
                  value={reason}
                  onChangeText={setReason}
                  multiline
                />
              </View>
            </Card>

            <Card variant="filled" style={styles.timerPreview}>
              <View style={styles.timerInfo}>
                <Text style={[styles.timerLabel, { color: themeColors.textSecondary }]}>
                  Timer Duration
                </Text>
                <Text style={[styles.timerValue, { color: selectedCategory.color }]}>
                  {formatCategoryTimer(timerMinutes)}
                </Text>
              </View>
              <View style={styles.xpPreview}>
                <Text style={[styles.xpLabel, { color: themeColors.textSecondary }]}>
                  XP if resisted
                </Text>
                <Text style={[styles.xpValue, { color: colors.success }]}>
                  +{xpPreview}
                </Text>
              </View>
            </Card>

            <Button
              title="Start Timer"
              onPress={handleSubmit}
              size="lg"
              fullWidth
              style={styles.submitButton}
            />
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  formCard: {
    marginBottom: spacing.md,
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.xs,
  },
  input: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: typography.size.md,
    minHeight: 48,
  },
  timerPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  timerInfo: {},
  timerLabel: {
    fontSize: typography.size.sm,
  },
  timerValue: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  xpPreview: {
    alignItems: 'flex-end',
  },
  xpLabel: {
    fontSize: typography.size.sm,
  },
  xpValue: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
  },
  submitButton: {
    marginTop: spacing.md,
  },
});
