// @reloop/mobile-app — Complete ReLoop Design System
// Reference: UI spec with Emerald Green #16C45B + White luxury theme

import { StyleSheet, Platform } from 'react-native';

// ─── Color Palette ────────────────────────────────────────────────────────────

export const COLORS = {
  // Brand
  primary: '#16C45B',
  primaryDark: '#0D9A47',
  primaryDarker: '#0A7A38',
  primaryLight: '#E8FBF0',
  primaryLighter: '#F0FDF4',
  secondary: '#32D67A',
  accent: '#00C896',
  accentLight: '#E0FBF5',

  // Backgrounds
  background: '#FFFFFF',
  surface: '#F7FFF8',
  surfaceElevated: '#F0FDF4',

  // Cards / Glass
  card: 'rgba(255, 255, 255, 0.92)',
  cardBorder: 'rgba(255, 255, 255, 0.9)',
  glass: 'rgba(255, 255, 255, 0.78)',
  glassBorder: 'rgba(255, 255, 255, 0.65)',
  glassGreen: 'rgba(22, 196, 91, 0.06)',
  glassGreenBorder: 'rgba(22, 196, 91, 0.15)',

  // Text
  text: '#111827',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textDisabled: '#D1D5DB',
  textInverse: '#FFFFFF',
  textGreen: '#0D9A47',

  // Borders
  border: '#EAF4EC',
  borderStrong: '#D1FAE5',
  borderInput: '#E5E7EB',
  borderFocus: '#16C45B',

  // Semantic
  success: '#22C55E',
  successLight: '#DCFCE7',
  successDark: '#16A34A',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  info: '#3B82F6',
  infoLight: '#DBEAFE',
  purple: '#8B5CF6',
  purpleLight: '#EDE9FE',
  orange: '#F97316',
  orangeLight: '#FED7AA',

  // Tints
  greenTint5: 'rgba(22, 196, 91, 0.05)',
  greenTint10: 'rgba(22, 196, 91, 0.10)',
  greenTint15: 'rgba(22, 196, 91, 0.15)',
  greenTint20: 'rgba(22, 196, 91, 0.20)',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.1)',
  overlayDark: 'rgba(0, 0, 0, 0.7)',

  // Gradients (as tuples)
  gradientPrimary: ['#16C45B', '#00C896'] as [string, string],
  gradientPrimaryReverse: ['#00C896', '#16C45B'] as [string, string],
  gradientSplash: ['#052B14', '#0D4F2B', '#16C45B'] as [string, string, string],
  gradientCard: ['rgba(255,255,255,0.95)', 'rgba(240,253,244,0.90)'] as [string, string],
  gradientGreen: ['#16C45B', '#059669'] as [string, string],
  gradientSky: ['#E8FBF0', '#F7FFF8'] as [string, string],
  gradientEarnings: ['#32D67A', '#16C45B'] as [string, string],
} as const;

// ─── Typography ───────────────────────────────────────────────────────────────

export const FONTS = {
  light: 'Poppins_300Light',
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  extraBold: 'Poppins_800ExtraBold',
} as const;

export const FONT_SIZES = {
  '2xs': 10,
  xs: 11,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 22,
  '3xl': 26,
  '4xl': 30,
  '5xl': 36,
  '6xl': 42,
  '7xl': 52,
} as const;

export const LINE_HEIGHTS = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.7,
} as const;

// ─── Spacing ──────────────────────────────────────────────────────────────────

export const SPACING = {
  '2xs': 2,
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 28,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
  '7xl': 80,
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────

export const RADIUS = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  '2xl': 28,
  '3xl': 34,
  '4xl': 40,
  full: 9999,
} as const;

// ─── Shadows ──────────────────────────────────────────────────────────────────

export const SHADOWS = {
  none: {},

  xs: {
    shadowColor: '#16C45B',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },

  sm: {
    shadowColor: '#16C45B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },

  md: {
    shadowColor: '#16C45B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 14,
    elevation: 4,
  },

  lg: {
    shadowColor: '#16C45B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.11,
    shadowRadius: 22,
    elevation: 8,
  },

  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.10,
    shadowRadius: 30,
    elevation: 12,
  },

  card: {
    shadowColor: '#16C45B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 5,
  },

  button: {
    shadowColor: '#16C45B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.30,
    shadowRadius: 16,
    elevation: 8,
  },

  dark: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// ─── Glass Style Mixin ────────────────────────────────────────────────────────

export const GLASS_CARD = {
  backgroundColor: 'rgba(255, 255, 255, 0.88)',
  borderRadius: RADIUS['2xl'],
  borderWidth: 1.5,
  borderColor: 'rgba(255, 255, 255, 0.95)',
  ...SHADOWS.card,
} as const;

export const GLASS_GREEN_CARD = {
  backgroundColor: 'rgba(22, 196, 91, 0.06)',
  borderRadius: RADIUS['2xl'],
  borderWidth: 1.5,
  borderColor: 'rgba(22, 196, 91, 0.15)',
  ...SHADOWS.sm,
} as const;

// ─── Pre-composed Text Styles ─────────────────────────────────────────────────

export const TEXT = StyleSheet.create({
  // Display
  hero: { fontFamily: FONTS.extraBold, fontSize: FONT_SIZES['6xl'], color: COLORS.text, lineHeight: FONT_SIZES['6xl'] * 1.15 },
  display: { fontFamily: FONTS.bold, fontSize: FONT_SIZES['5xl'], color: COLORS.text, lineHeight: FONT_SIZES['5xl'] * 1.2 },

  // Headings
  h1: { fontFamily: FONTS.bold, fontSize: FONT_SIZES['4xl'], color: COLORS.text, lineHeight: FONT_SIZES['4xl'] * 1.2 },
  h2: { fontFamily: FONTS.bold, fontSize: FONT_SIZES['3xl'], color: COLORS.text, lineHeight: FONT_SIZES['3xl'] * 1.25 },
  h3: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES['2xl'], color: COLORS.text, lineHeight: FONT_SIZES['2xl'] * 1.3 },
  h4: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.xl, color: COLORS.text },
  h5: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.lg, color: COLORS.text },
  h6: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.md, color: COLORS.text },

  // Body
  bodyLg: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.md, color: COLORS.text, lineHeight: FONT_SIZES.md * 1.6 },
  body: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.base, color: COLORS.text, lineHeight: FONT_SIZES.base * 1.6 },
  bodySm: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.text, lineHeight: FONT_SIZES.sm * 1.6 },

  // Labels
  label: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.base, color: COLORS.text },
  labelSm: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.text },
  labelXs: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.xs, color: COLORS.text },

  // Caption
  caption: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.xs, color: COLORS.textSecondary },

  // Muted
  muted: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.base, color: COLORS.textSecondary },
  mutedSm: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textSecondary },

  // Primary colored
  primary: { fontFamily: FONTS.semiBold, fontSize: FONT_SIZES.base, color: COLORS.primary },
  primarySm: { fontFamily: FONTS.medium, fontSize: FONT_SIZES.sm, color: COLORS.primary },

  // White
  white: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.base, color: COLORS.textInverse },
  whiteSm: { fontFamily: FONTS.regular, fontSize: FONT_SIZES.sm, color: COLORS.textInverse },
  whiteBold: { fontFamily: FONTS.bold, fontSize: FONT_SIZES.base, color: COLORS.textInverse },
});

// ─── Screen Defaults ──────────────────────────────────────────────────────────

export const SCREEN = {
  paddingHorizontal: SPACING.base,
  paddingTop: SPACING.lg,
  paddingBottom: SPACING['4xl'],
} as const;

export const HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 } as const;
