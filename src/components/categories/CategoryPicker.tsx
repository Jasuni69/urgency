import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { spacing, typography, borderRadius } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { Category } from '../../types';

interface CategoryPickerProps {
  categories: Category[];
  selectedId?: string;
  onSelect: (category: Category) => void;
  columns?: number;
}

export function CategoryPicker({
  categories,
  selectedId,
  onSelect,
  columns = 3,
}: CategoryPickerProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.grid, { gap: spacing.md }]}>
        {categories.map((category) => {
          const isSelected = category.id === selectedId;
          return (
            <TouchableOpacity
              key={category.id}
              onPress={() => onSelect(category)}
              activeOpacity={0.7}
              style={[
                styles.item,
                {
                  width: `${100 / columns - 4}%`,
                  backgroundColor: isSelected
                    ? category.color + '30'
                    : colors.surfaceSecondary,
                  borderColor: isSelected ? category.color : 'transparent',
                },
              ]}
            >
              <Text style={styles.emoji}>{category.emoji}</Text>
              <Text
                style={[styles.name, { color: colors.text }]}
                numberOfLines={2}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    minHeight: 100,
  },
  emoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
    textAlign: 'center',
  },
});
