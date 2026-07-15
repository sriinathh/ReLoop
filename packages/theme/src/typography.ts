// @reloop/theme — Typography scale (Poppins) for ReLoop

/**
 * Typographic design tokens. Poppins is the primary UI font, JetBrains Mono
 * is reserved for code / monospaced contexts.
 */
export const typography = {
  fontFamily: {
    primary: 'Poppins',
    mono: 'JetBrains Mono',
  },
  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  lineHeight: {
    xs: 16,
    sm: 20,
    base: 24,
    lg: 28,
    xl: 28,
    '2xl': 32,
    '3xl': 38,
    '4xl': 44,
    '5xl': 56,
  },
  letterSpacing: {
    tight: -0.4,
    normal: 0,
    wide: 0.4,
  },
} as const;

export type Typography = typeof typography;
