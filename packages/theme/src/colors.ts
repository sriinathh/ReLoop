// @reloop/theme — Color palette and semantic light/dark palettes for ReLoop

/**
 * Core brand + semantic color scales for ReLoop.
 * Primary is Emerald Green (#10B981) with a full 50–900 tonal scale.
 */
export const colors = {
  primary: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    200: '#A7F3D0',
    300: '#6EE7B7',
    400: '#34D399',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
    800: '#065F46',
    900: '#064E3B',
  },
  neutral: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
    950: '#030712',
  },
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
  },
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
  },
  success: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
  },
  info: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
  },
  common: {
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
  },
} as const;

/**
 * Semantic surface palette applied when the app is in light mode.
 */
export const lightPalette = {
  background: '#FFFFFF',
  surface: '#F9FAFB',
  border: '#E5E7EB',
  text: {
    primary: '#111827',
    secondary: '#4B5563',
    disabled: '#9CA3AF',
  },
  overlay: 'rgba(17, 24, 39, 0.48)',
} as const;

/**
 * Semantic surface palette applied when the app is in dark mode.
 */
export const darkPalette = {
  background: '#0B0F14',
  surface: '#111827',
  border: '#1F2937',
  text: {
    primary: '#F9FAFB',
    secondary: '#D1D5DB',
    disabled: '#6B7280',
  },
  overlay: 'rgba(0, 0, 0, 0.64)',
} as const;

export type Colors = typeof colors;
export type SemanticPalette = typeof lightPalette;
export type ThemeMode = 'light' | 'dark';
