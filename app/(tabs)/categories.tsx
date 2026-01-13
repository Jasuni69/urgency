import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import { useCategoryStore } from '../../src/stores/categoryStore';
import { spacing, typography, colors, borderRadius } from '../../src/constants/theme';
import { CategoryItem } from '../../src/components/categories';

export default function CategoriesScreen() {
  const { colors: themeColors } = useTheme();
  const categories = useCategoryStore((state) => state.categories);
  const updateCategory = useCategoryStore((state) => state.updateCategory);

  const sortedCategories = [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
  const defaultCategories = sortedCategories.filter((c) => c.isDefault);
  const customCategories = sortedCategories.filter((c) => !c.isDefault);

  const handleCategoryPress = (categoryId: string) => {
    router.push(`/category-edit?id=${categoryId}`);
  };

  const handleToggleVisibility = (categoryId: string, visible: boolean) => {
    updateCategory(categoryId, { isHidden: !visible });
  };

  const handleAddCategory = () => {
    router.push('/category-edit');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: themeColors.background }]}
      contentContainerStyle={styles.content}
    >
      {customCategories.length > 0 && (
        <>
          <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
            Custom Categories
          </Text>
          {customCategories.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              onPress={() => handleCategoryPress(category.id)}
              onToggleVisibility={(visible) =>
                handleToggleVisibility(category.id, visible)
              }
            />
          ))}
        </>
      )}

      <Text style={[styles.sectionTitle, { color: themeColors.textSecondary }]}>
        Default Categories
      </Text>
      {defaultCategories.map((category) => (
        <CategoryItem
          key={category.id}
          category={category}
          onPress={() => handleCategoryPress(category.id)}
          onToggleVisibility={(visible) =>
            handleToggleVisibility(category.id, visible)
          }
        />
      ))}

      <TouchableOpacity
        style={[styles.addButton, { borderColor: themeColors.border }]}
        onPress={handleAddCategory}
        activeOpacity={0.7}
      >
        <Ionicons name="add-circle-outline" size={24} color={colors.primary} />
        <Text style={[styles.addButtonText, { color: colors.primary }]}>
          Add Custom Category
        </Text>
      </TouchableOpacity>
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
  sectionTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    marginTop: spacing.lg,
  },
  addButtonText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    marginLeft: spacing.sm,
  },
});
