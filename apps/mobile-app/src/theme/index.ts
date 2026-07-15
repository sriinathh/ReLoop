// @reloop/mobile-app — Theme barrel: exports lightTheme, darkTheme, and AppTheme type
import { lightColors, darkColors } from './colors';
import { typography, fontFamilies, fontSizes } from './typography';
import { spacing } from './spacing';

const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
} as const;

const radii = {
  sm:   4,
  md:   8,
  lg:   12,
  xl:   16,
  '2xl': 24,
  full: 9999,
} as const;

export const lightTheme = {
  dark: false,
  colors: lightColors,
  typography,
  fontFamilies,
  fontSizes,
  spacing,
  shadows,
  radii,
} as const;

export const darkTheme = {
  dark: true,
  colors: darkColors,
  typography,
  fontFamilies,
  fontSizes,
  spacing,
  shadows,
  radii,
} as const;

export type AppTheme = typeof lightTheme | typeof darkTheme;

export { lightColors, darkColors } from './colors';
export type { ColorPalette } from './colors';
export { typography, fontFamilies, fontSizes, lineHeights } from './typography';
export type { TypographyStyle } from './typography';
export { spacing } from './spacing';
export type { SpacingKey, SpacingValue } from './spacing';
