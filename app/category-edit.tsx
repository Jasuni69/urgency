import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../src/hooks/useTheme';
import { useCategoryStore } from '../src/stores/categoryStore';
import { spacing, typography, borderRadius, colors } from '../src/constants/theme';
import { Button, Card } from '../src/components/ui';

const EMOJI_OPTIONS = [
  '🍬', '🍔', '🥡', '☕', '🛒', '💸', '💔', '😤', '📱', '🍺', '📲',
  '🎮', '📺', '🛍️', '💄', '👟', '🍕', '🍦', '🍪', '🎁', '💳', '🚗',
];

const COLOR_OPTIONS = [
  colors.category.red,
  colors.category.orange,
  colors.category.amber,
  colors.category.yellow,
  colors.category.lime,
  colors.category.green,
  colors.category.emerald,
  colors.category.teal,
  colors.category.cyan,
  colors.category.sky,
  colors.category.blue,
  colors.category.indigo,
  colors.category.violet,
  colors.category.purple,
  colors.category.fuchsia,
  colors.category.pink,
  colors.category.rose,
];

const TIMER_OPTIONS = [
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '1 hour', value: 60 },
  { label: '2 hours', value: 120 },
  { label: '6 hours', value: 360 },
  { label: '12 hours', value: 720 },
  { label: '1 day', value: 1440 },
  { label: '3 days', value: 4320 },
  { label: '1 week', value: 10080 },
  { label: '30 days', value: 43200 },
];

const DIFFICULTY_OPTIONS = [
  { label: '1x (Easy)', value: 1 },
  { label: '1.5x', value: 1.5 },
  { label: '2x (Medium)', value: 2 },
  { label: '3x', value: 3 },
  { label: '4x (Hard)', value: 4 },
  { label: '5x (Very Hard)', value: 5 },
];

export default function CategoryEditScreen() {
  const { colors: themeColors } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const getCategoryById = useCategoryStore((state) => state.getCategoryById);
  const addCategory = useCategoryStore((state) => state.addCategory);
  const updateCategory = useCategoryStore((state) => state.updateCategory);
  const deleteCategory = useCategoryStore((state) => state.deleteCategory);

  const existingCategory = id ? getCategoryById(id) : null;
  const isEditing = !!existingCategory;

  const [name, setName] = useState(existingCategory?.name || '');
  const [emoji, setEmoji] = useState(existingCategory?.emoji || '🎯');
  const [color, setColor] = useState(existingCategory?.color || colors.category.blue);
  const [timerMinutes, setTimerMinutes] = useState(
    existingCategory?.defaultTimerMinutes || 60
  );
  const [difficulty, setDifficulty] = useState(
    existingCategory?.difficultyMultiplier || 2
  );

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a category name');
      return;
    }

    if (isEditing && existingCategory) {
      updateCategory(existingCategory.id, {
        name: name.trim(),
        emoji,
        color,
        defaultTimerMinutes: timerMinutes,
        difficultyMultiplier: difficulty,
      });
    } else {
      addCategory({
        name: name.trim(),
        emoji,
        color,
        defaultTimerMinutes: timerMinutes,
        difficultyMultiplier: difficulty,
        isDefault: false,
        isHidden: false,
      });
    }

    router.back();
  };

  const handleDelete = () => {
    if (!existingCategory) return;

    Alert.alert(
      'Delete Category',
      `Are you sure you want to delete "${existingCategory.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteCategory(existingCategory.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: themeColors.background }]}
      contentContainerStyle={styles.content}
    >
      <Card variant="outlined" style={styles.formCard}>
        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, { color: themeColors.text }]}>
            Category Name
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: themeColors.surfaceSecondary,
                color: themeColors.text,
              },
            ]}
            placeholder="e.g., Snacks"
            placeholderTextColor={themeColors.textTertiary}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, { color: themeColors.text }]}>
            Emoji
          </Text>
          <View style={styles.optionsGrid}>
            {EMOJI_OPTIONS.map((e) => (
              <TouchableOpacity
                key={e}
                style={[
                  styles.emojiOption,
                  emoji === e && { backgroundColor: color + '30' },
                ]}
                onPress={() => setEmoji(e)}
              >
                <Text style={styles.emojiText}>{e}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, { color: themeColors.text }]}>
            Color
          </Text>
          <View style={styles.colorGrid}>
            {COLOR_OPTIONS.map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.colorOption,
                  { backgroundColor: c },
                  color === c && styles.colorOptionSelected,
                ]}
                onPress={() => setColor(c)}
              />
            ))}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, { color: themeColors.text }]}>
            Default Timer
          </Text>
          <View style={styles.optionsGrid}>
            {TIMER_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.timerOption,
                  { backgroundColor: themeColors.surfaceSecondary },
                  timerMinutes === option.value && {
                    backgroundColor: color + '30',
                    borderColor: color,
                  },
                ]}
                onPress={() => setTimerMinutes(option.value)}
              >
                <Text
                  style={[
                    styles.timerOptionText,
                    { color: themeColors.text },
                    timerMinutes === option.value && { color },
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, { color: themeColors.text }]}>
            Difficulty (XP Multiplier)
          </Text>
          <View style={styles.optionsGrid}>
            {DIFFICULTY_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.timerOption,
                  { backgroundColor: themeColors.surfaceSecondary },
                  difficulty === option.value && {
                    backgroundColor: color + '30',
                    borderColor: color,
                  },
                ]}
                onPress={() => setDifficulty(option.value)}
              >
                <Text
                  style={[
                    styles.timerOptionText,
                    { color: themeColors.text },
                    difficulty === option.value && { color },
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Card>

      <Button
        title={isEditing ? 'Save Changes' : 'Create Category'}
        onPress={handleSave}
        size="lg"
        fullWidth
      />

      {isEditing && !existingCategory?.isDefault && (
        <Button
          title="Delete Category"
          onPress={handleDelete}
          variant="danger"
          size="lg"
          fullWidth
          style={styles.deleteButton}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  formCard: {
    marginBottom: spacing.lg,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  inputLabel: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    marginBottom: spacing.sm,
  },
  input: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: typography.size.md,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  emojiOption: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiText: {
    fontSize: 24,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  colorOption: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
  },
  colorOptionSelected: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  timerOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  timerOptionText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  deleteButton: {
    marginTop: spacing.md,
  },
});
