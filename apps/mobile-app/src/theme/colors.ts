// @reloop/mobile-app — Color palette: Emerald Green (#10B981) + White, dark mode support
export const palette = {
  // Primary — Emerald Green
  primary50:  '#ECFDF5',
  primary100: '#D1FAE5',
  primary200: '#A7F3D0',
  primary300: '#6EE7B7',
  primary400: '#34D399',
  primary500: '#10B981',
  primary600: '#059669',
  primary700: '#047857',
  primary800: '#065F46',
  primary900: '#064E3B',

  // Neutrals
  white:    '#FFFFFF',
  gray50:   '#F9FAFB',
  gray100:  '#F3F4F6',
  gray200:  '#E5E7EB',
  gray300:  '#D1D5DB',
  gray400:  '#9CA3AF',
  gray500:  '#6B7280',
  gray600:  '#4B5563',
  gray700:  '#374151',
  gray800:  '#1F2937',
  gray900:  '#111827',
  black:    '#000000',

  // Semantic
  success: '#10B981',
  warning: '#F59E0B',
  error:   '#EF4444',
  info:    '#3B82F6',
} as const;

export const lightColors = {
  background:      palette.white,
  surface:         palette.gray50,
  card:            palette.white,
  primary:         palette.primary500,
  primaryLight:    palette.primary100,
  primaryDark:     palette.primary700,
  text:            palette.gray900,
  textSecondary:   palette.gray500,
  textInverse:     palette.white,
  border:          palette.gray200,
  divider:         palette.gray100,
  success:         palette.success,
  warning:         palette.warning,
  error:           palette.error,
  info:            palette.info,
} as const;

export const darkColors = {
  background:      palette.gray900,
  surface:         palette.gray800,
  card:            palette.gray800,
  primary:         palette.primary400,
  primaryLight:    palette.primary900,
  primaryDark:     palette.primary300,
  text:            palette.gray50,
  textSecondary:   palette.gray400,
  textInverse:     palette.gray900,
  border:          palette.gray700,
  divider:         palette.gray800,
  success:         palette.success,
  warning:         palette.warning,
  error:           palette.error,
  info:            palette.info,
} as const;

export type ColorPalette = typeof lightColors;
