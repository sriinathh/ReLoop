// @reloop/mobile-app — Typography scale using Poppins font family
import { StyleSheet } from 'react-native';

export const fontFamilies = {
  regular:   'Poppins_400Regular',
  medium:    'Poppins_500Medium',
  semibold:  'Poppins_600SemiBold',
  bold:      'Poppins_700Bold',
} as const;

export const fontSizes = {
  xs:   10,
  sm:   12,
  base: 14,
  md:   16,
  lg:   18,
  xl:   20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
  '5xl': 40,
} as const;

export const lineHeights = {
  tight:   1.25,
  normal:  1.5,
  relaxed: 1.75,
} as const;

export const typography = StyleSheet.create({
  // Display
  displayLarge: { fontFamily: fontFamilies.bold,     fontSize: fontSizes['5xl'], lineHeight: fontSizes['5xl'] * lineHeights.tight },
  displayMedium: { fontFamily: fontFamilies.bold,    fontSize: fontSizes['4xl'], lineHeight: fontSizes['4xl'] * lineHeights.tight },
  displaySmall: { fontFamily: fontFamilies.semibold, fontSize: fontSizes['3xl'], lineHeight: fontSizes['3xl'] * lineHeights.tight },

  // Headings
  h1: { fontFamily: fontFamilies.bold,     fontSize: fontSizes['2xl'], lineHeight: fontSizes['2xl'] * lineHeights.normal },
  h2: { fontFamily: fontFamilies.bold,     fontSize: fontSizes.xl,    lineHeight: fontSizes.xl    * lineHeights.normal },
  h3: { fontFamily: fontFamilies.semibold, fontSize: fontSizes.lg,    lineHeight: fontSizes.lg    * lineHeights.normal },
  h4: { fontFamily: fontFamilies.semibold, fontSize: fontSizes.md,    lineHeight: fontSizes.md    * lineHeights.normal },

  // Body
  bodyLarge:  { fontFamily: fontFamilies.regular, fontSize: fontSizes.md,   lineHeight: fontSizes.md   * lineHeights.relaxed },
  bodyMedium: { fontFamily: fontFamilies.regular, fontSize: fontSizes.base, lineHeight: fontSizes.base * lineHeights.relaxed },
  bodySmall:  { fontFamily: fontFamilies.regular, fontSize: fontSizes.sm,   lineHeight: fontSizes.sm   * lineHeights.relaxed },

  // Labels
  labelLarge:  { fontFamily: fontFamilies.medium, fontSize: fontSizes.base, lineHeight: fontSizes.base * lineHeights.normal },
  labelMedium: { fontFamily: fontFamilies.medium, fontSize: fontSizes.sm,   lineHeight: fontSizes.sm   * lineHeights.normal },
  labelSmall:  { fontFamily: fontFamilies.medium, fontSize: fontSizes.xs,   lineHeight: fontSizes.xs   * lineHeights.normal },

  // Captions & helpers
  caption: { fontFamily: fontFamilies.regular, fontSize: fontSizes.xs, lineHeight: fontSizes.xs * lineHeights.normal },
});

export type TypographyStyle = keyof typeof typography;
