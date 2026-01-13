import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { spacing, borderRadius, shadows, gradients, colors } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'filled';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  active?: boolean; // Adds gradient border when true
  activeGradient?: readonly [string, string]; // Custom gradient for active state
}

export function Card({
  children,
  style,
  onPress,
  variant = 'elevated',
  padding = 'md',
  active = false,
  activeGradient,
}: CardProps) {
  const { colors: themeColors } = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'elevated':
      case 'outlined':
        return themeColors.surface;
      case 'filled':
        return themeColors.surfaceSecondary;
      default:
        return themeColors.surface;
    }
  };

  const paddingValue = {
    none: 0,
    sm: spacing.sm,
    md: spacing.md,
    lg: spacing.lg,
  };

  const cardStyle: ViewStyle = {
    backgroundColor: getBackgroundColor(),
    borderRadius: borderRadius.lg,
    padding: paddingValue[padding],
    ...(variant === 'outlined' && !active && {
      borderWidth: 1,
      borderColor: themeColors.border,
    }),
    ...(variant === 'elevated' && shadows.md),
  };

  // Gradient border wrapper for active state
  if (active) {
    const gradientToUse = activeGradient || gradients.primary;
    const content = (
      <LinearGradient
        colors={gradientToUse}
        start={gradients.diagonal.start}
        end={gradients.diagonal.end}
        style={[styles.gradientBorder]}
      >
        <View style={[styles.innerCard, { backgroundColor: getBackgroundColor(), padding: paddingValue[padding] }]}>
          {children}
        </View>
      </LinearGradient>
    );

    if (onPress) {
      return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={style}>
          {content}
        </TouchableOpacity>
      );
    }

    return <View style={style}>{content}</View>;
  }

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={[cardStyle, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  gradientBorder: {
    padding: 2,
    borderRadius: borderRadius.lg,
  },
  innerCard: {
    borderRadius: borderRadius.lg - 2,
  },
});
