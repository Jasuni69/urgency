import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, typography, gradients, shadows } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';
import { haptics } from '../../utils/haptics';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  icon,
}: ButtonProps) {
  const { isDark, colors: themeColors } = useTheme();

  const handlePress = () => {
    haptics.buttonPress();
    onPress();
  };

  const getBackgroundColor = () => {
    if (disabled) return themeColors.border;

    switch (variant) {
      case 'primary':
        return 'transparent'; // Gradient handles this
      case 'secondary':
        return themeColors.surfaceSecondary;
      case 'danger':
        return colors.danger;
      case 'success':
        return 'transparent'; // Gradient handles this
      case 'outline':
      case 'ghost':
        return 'transparent';
      default:
        return colors.primary;
    }
  };

  const getTextColor = () => {
    if (disabled) return themeColors.textTertiary;

    switch (variant) {
      case 'primary':
      case 'success':
      case 'danger':
        return '#FFFFFF';
      case 'secondary':
        return themeColors.text;
      case 'outline':
        return colors.primary;
      case 'ghost':
        return themeColors.text;
      default:
        return '#FFFFFF';
    }
  };

  const getBorderColor = () => {
    if (disabled) return themeColors.border;
    if (variant === 'outline') return colors.primary;
    return 'transparent';
  };

  const getGradientColors = () => {
    if (variant === 'primary') return gradients.primary;
    if (variant === 'success') return gradients.success;
    return null;
  };

  const sizeStyles = {
    sm: {
      paddingVertical: spacing.sm + 2,
      paddingHorizontal: spacing.md,
      fontSize: typography.size.sm,
    },
    md: {
      paddingVertical: spacing.md - 2,
      paddingHorizontal: spacing.lg,
      fontSize: typography.size.md,
    },
    lg: {
      paddingVertical: spacing.md + 2,
      paddingHorizontal: spacing.xl,
      fontSize: typography.size.lg,
    },
  };

  const gradientColors = getGradientColors();
  const useGradient = gradientColors && !disabled;
  const shouldGlow = (variant === 'primary' || variant === 'success') && !disabled;

  const buttonContent = (
    <>
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {icon}
          <Text
            style={[
              styles.text,
              {
                color: getTextColor(),
                fontSize: sizeStyles[size].fontSize,
                marginLeft: icon ? spacing.sm : 0,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </>
  );

  const buttonStyle: ViewStyle[] = [
    styles.button,
    {
      backgroundColor: getBackgroundColor(),
      borderColor: getBorderColor(),
      paddingVertical: sizeStyles[size].paddingVertical,
      paddingHorizontal: sizeStyles[size].paddingHorizontal,
    },
    fullWidth ? styles.fullWidth : {},
    shouldGlow ? shadows.glow : {},
    style || {},
  ];

  if (useGradient) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[fullWidth ? styles.fullWidth : {}, shouldGlow ? shadows.glow : {}, style || {}]}
      >
        <LinearGradient
          colors={gradientColors}
          start={gradients.horizontal.start}
          end={gradients.horizontal.end}
          style={[
            styles.button,
            styles.gradientButton,
            {
              paddingVertical: sizeStyles[size].paddingVertical,
              paddingHorizontal: sizeStyles[size].paddingHorizontal,
            },
          ]}
        >
          {buttonContent}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={buttonStyle}
    >
      {buttonContent}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
  },
  gradientButton: {
    borderWidth: 0,
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    fontWeight: typography.weight.bold,
  },
});
