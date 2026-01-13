import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { spacing, typography, borderRadius } from '../../constants/theme';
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
  const { colors } = useTheme();

  return (
    <Card
      onPress={onPress}
      variant="outlined"
      padding="md"
      style={category.isHidden ? [styles.card, styles.cardHidden] : styles.card}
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
        <View style={styles.info}>
          <Text
            style={[
              styles.name,
              { color: colors.text },
              category.isHidden && { opacity: 0.5 },
            ]}
          >
            {category.name}
          </Text>
          <Text style={[styles.timer, { color: colors.textSecondary }]}>
            {formatCategoryTimer(category.defaultTimerMinutes)}
          </Text>
        </View>
        <View style={styles.actions}>
          <Switch
            value={!category.isHidden}
            onValueChange={(value) => onToggleVisibility(value)}
            trackColor={{ false: colors.border, true: category.color + '80' }}
            thumbColor={!category.isHidden ? category.color : colors.textTertiary}
          />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm,
  },
  cardHidden: {
    opacity: 0.7,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emojiContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  emoji: {
    fontSize: 22,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
  },
  timer: {
    fontSize: typography.size.sm,
  },
  actions: {
    marginLeft: spacing.md,
  },
});
