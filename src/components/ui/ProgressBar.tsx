import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { borderRadius, colors, gradients } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface ProgressBarProps {
  progress: number; // 0-1
  height?: number;
  color?: string;
  backgroundColor?: string;
  animated?: boolean;
  style?: ViewStyle;
  gradient?: readonly [string, string]; // Use gradient instead of solid color
}

export function ProgressBar({
  progress,
  height = 8,
  color,
  backgroundColor,
  animated = true,
  style,
  gradient,
}: ProgressBarProps) {
  const { colors: themeColors } = useTheme();
  const animatedWidth = useRef(new Animated.Value(0)).current;

  const clampedProgress = Math.min(1, Math.max(0, progress));

  useEffect(() => {
    if (animated) {
      Animated.spring(animatedWidth, {
        toValue: clampedProgress,
        useNativeDriver: false,
        friction: 10,
        tension: 50,
      }).start();
    } else {
      animatedWidth.setValue(clampedProgress);
    }
  }, [clampedProgress, animated]);

  const bgColor = backgroundColor || themeColors.surfaceSecondary;
  const fillColor = color || colors.primary;

  // For gradient, we need a different approach
  // We'll use a mask-like effect with overflow hidden
  const useGradient = !!gradient;

  return (
    <View
      style={[
        styles.container,
        {
          height,
          backgroundColor: bgColor,
          borderRadius: height / 2,
        },
        style,
      ]}
    >
      {useGradient ? (
        <Animated.View
          style={[
            styles.fill,
            {
              height,
              borderRadius: height / 2,
              overflow: 'hidden',
              width: animatedWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        >
          <LinearGradient
            colors={gradient}
            start={gradients.horizontal.start}
            end={gradients.horizontal.end}
            style={{ width: '100%', height: '100%' }}
          />
        </Animated.View>
      ) : (
        <Animated.View
          style={[
            styles.fill,
            {
              height,
              backgroundColor: fillColor,
              borderRadius: height / 2,
              width: animatedWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
