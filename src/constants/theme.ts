// Theme constants for the app
// Bold & Energetic design - Electric purple with cyan/lime accents

export const colors = {
  // Primary palette - Electric Violet
  primary: '#8B5CF6',
  primaryLight: '#A78BFA',
  primaryDark: '#7C3AED',

  // Accent colors
  accent1: '#22D3EE', // Cyan
  accent2: '#84CC16', // Lime

  // Semantic colors - Punchy
  success: '#22C55E',
  successLight: '#4ADE80',
  warning: '#FBBF24',
  warningLight: '#FCD34D',
  danger: '#EF4444',
  dangerLight: '#F87171',

  // Neutral palette - Light mode (secondary)
  light: {
    background: '#F8F7FF',
    surface: '#FFFFFF',
    surfaceSecondary: '#F0EFFF',
    text: '#18181B',
    textSecondary: '#6B6B8D',
    textTertiary: '#9898B3',
    border: '#E4E4F0',
    borderLight: '#F4F4FF',
  },

  // Neutral palette - Dark mode (primary, colors pop)
  dark: {
    background: '#0F0F1A',
    surface: '#1A1A2E',
    surfaceSecondary: '#252542',
    text: '#FFFFFF',
    textSecondary: '#A1A1C7',
    textTertiary: '#6B6B8D',
    border: '#2D2D4A',
    borderLight: '#3D3D5C',
  },

  // Category colors
  category: {
    red: '#EF4444',
    orange: '#F97316',
    amber: '#F59E0B',
    yellow: '#EAB308',
    lime: '#84CC16',
    green: '#22C55E',
    emerald: '#10B981',
    teal: '#14B8A6',
    cyan: '#22D3EE',
    sky: '#0EA5E9',
    blue: '#3B82F6',
    indigo: '#6366F1',
    violet: '#8B5CF6',
    purple: '#A855F7',
    fuchsia: '#D946EF',
    pink: '#EC4899',
    rose: '#F43F5E',
  },
};

// Gradient definitions
export const gradients = {
  primary: ['#8B5CF6', '#EC4899'] as const, // Purple to Pink
  success: ['#22C55E', '#84CC16'] as const, // Green to Lime
  xp: ['#8B5CF6', '#22D3EE'] as const, // Purple to Cyan
  danger: ['#EF4444', '#F97316'] as const, // Red to Orange
  // Start and end points for LinearGradient
  horizontal: { start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
  vertical: { start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
  diagonal: { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  // Font sizes
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    display: 48,
    hero: 64,
  },
  // Font weights - bolder overall
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  // Line heights
  lineHeight: {
    tight: 1.1,
    normal: 1.4,
    relaxed: 1.6,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  // Glow effect - use sparingly (primary CTA, resist success, achievements only)
  glow: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  glowSuccess: {
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const animation = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
    celebration: 1500,
  },
  // Spring configs for Reanimated
  spring: {
    bouncy: { damping: 10, stiffness: 100 },
    snappy: { damping: 15, stiffness: 150 },
    gentle: { damping: 20, stiffness: 80 },
  },
};
