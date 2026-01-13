import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { spacing, typography, borderRadius, colors } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { Category } from '../../types';
import { formatCategoryTimer } from '../../utils/formatters';
import { Card } from '../ui';

interface CategoryItemProps {
  category: Category;
  onPress: () => void;
  onToggleVisibility: (visible: boolean) => void;
}

export function CategoryItem({
  category,
  onPress,
  onToggleVisibility,
}: CategoryItemProps) {
  const { colors: themeColors } = useTheme();

  return (
    <Card
      onPress={onPress}
      variant="outlined"
      padding="md"
      style={styles.card}
    >
      {/* Accent left border */}
      <View style={[styles.accentBorder, { backgroundColor: category.color }]} />
      
      <View style={styles.content}>
        <View
          style={[
            styles.emojiContainer,
            { backgroundColor: category.color + '30' },
          ]}
        >
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>
        <View style={styles.info}>
          <Text
            style={[
              styles.name,
              { color: themeColors.text },
              category.isHidden && { opacity: 0.5 },
            ]}
          >
            {category.name}
          </Text>
          <Text style={[styles.timer, { color: themeColors.textSecondary }]}>
            {formatCategoryTimer(category.defaultTimerMinutes)}
          </Text>
        </View>
        <View style={styles.actions}>
          <Switch
            value={!category.isHidden}
            onValueChange={(value) => onToggleVisibility(value)}
            trackColor={{ false: themeColors.border, true: category.color + '80' }}
            thumbColor={!category.isHidden ? category.color : themeColors.textTertiary}
          />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  cardHidden: {
    opacity: 0.6,
  },
  accentBorder: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: borderRadius.lg,
    borderBottomLeftRadius: borderRadius.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.sm,
  },
  emojiContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  emoji: {
    fontSize: 24,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
  },
  timer: {
    fontSize: typography.size.sm,
    marginTop: 2,
  },
  actions: {
    marginLeft: spacing.md,
  },
});
