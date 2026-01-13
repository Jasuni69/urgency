import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, typography, spacing, shadows, animation } from '../../constants/theme';
import { haptics } from '../../utils/haptics';

const { width, height } = Dimensions.get('window');

interface ResistSuccessProps {
  visible: boolean;
  xpEarned: number;
  onComplete: () => void;
}

// Simple confetti particle
const Particle = ({ delay, startX }: { delay: number; startX: number }) => {
  const translateY = useRef(new Animated.Value(-50)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const randomEndX = (Math.random() - 0.5) * 200;
    
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: height + 100,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, {
          toValue: randomEndX,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(rotate, {
          toValue: Math.random() * 4 - 2,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.delay(1500),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]).start();
  }, []);

  const particleColors = [colors.success, colors.accent1, colors.accent2, colors.primary, '#EC4899'];
  const color = particleColors[Math.floor(Math.random() * particleColors.length)];

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          left: startX,
          backgroundColor: color,
          transform: [
            { translateY },
            { translateX },
            { rotate: rotate.interpolate({
              inputRange: [-2, 2],
              outputRange: ['-360deg', '360deg'],
            }) },
          ],
          opacity,
        },
      ]}
    />
  );
};

export function ResistSuccess({ visible, xpEarned, onComplete }: ResistSuccessProps) {
  const scale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const xpScale = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Trigger heavy haptic
      haptics.resistSuccess();

      // Reset values
      scale.setValue(0);
      textOpacity.setValue(0);
      xpScale.setValue(0);
      glowOpacity.setValue(0);

      // Animate sequence
      Animated.sequence([
        // Glow in
        Animated.timing(glowOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        // Text scales in with bounce
        Animated.parallel([
          Animated.spring(scale, {
            toValue: 1,
            friction: 4,
            tension: 50,
            useNativeDriver: true,
          }),
          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]),
        // XP pops in
        Animated.delay(200),
        Animated.spring(xpScale, {
          toValue: 1,
          friction: 5,
          tension: 80,
          useNativeDriver: true,
        }),
        // Hold
        Animated.delay(800),
        // Fade out
        Animated.parallel([
          Animated.timing(textOpacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(glowOpacity, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => {
        onComplete();
      });
    }
  }, [visible]);

  if (!visible) return null;

  // Generate confetti particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    delay: Math.random() * 300,
    startX: Math.random() * width,
  }));

  return (
    <Modal transparent visible={visible} animationType="none" statusBarTranslucent>
      <View style={styles.container}>
        {/* Particles */}
        {particles.map((p) => (
          <Particle key={p.id} delay={p.delay} startX={p.startX} />
        ))}

        {/* Glow background */}
        <Animated.View style={[styles.glowContainer, { opacity: glowOpacity }]}>
          <LinearGradient
            colors={['transparent', colors.success + '40', 'transparent']}
            style={styles.glow}
          />
        </Animated.View>

        {/* Main text */}
        <Animated.View
          style={[
            styles.textContainer,
            {
              transform: [{ scale }],
              opacity: textOpacity,
            },
          ]}
        >
          <Text style={styles.mainText}>YOU</Text>
          <Text style={styles.mainText}>RESISTED</Text>
        </Animated.View>

        {/* XP earned */}
        <Animated.View
          style={[
            styles.xpContainer,
            {
              transform: [{ scale: xpScale }],
              opacity: textOpacity,
            },
          ]}
        >
          <LinearGradient
            colors={gradients.xp}
            start={gradients.horizontal.start}
            end={gradients.horizontal.end}
            style={styles.xpBadge}
          >
            <Text style={styles.xpText}>+{xpEarned} XP</Text>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    width: width * 1.5,
    height: height * 0.6,
  },
  textContainer: {
    alignItems: 'center',
  },
  mainText: {
    fontSize: typography.size.hero,
    fontWeight: typography.weight.extrabold,
    color: colors.success,
    letterSpacing: 4,
    textShadowColor: colors.success,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  xpContainer: {
    marginTop: spacing.xl,
  },
  xpBadge: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: 100,
    ...shadows.glow,
  },
  xpText: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: '#FFFFFF',
  },
  particle: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 2,
  },
});
