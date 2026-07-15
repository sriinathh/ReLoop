// @reloop/theme — Elevation / shadow tokens (light + dark) for ReLoop

/**
 * Named elevation tokens. Each variant carries a `light` and `dark` value so
 * shadows remain perceptible on both surface palettes. `glass` is a soft,
 * frosted elevation used for glassmorphism surfaces.
 */
export const shadows = {
  none: {
    light: 'none',
    dark: 'none',
  },
  sm: {
    light: '0 1px 2px 0 rgba(16, 24, 40, 0.06)',
    dark: '0 1px 2px 0 rgba(0, 0, 0, 0.40)',
  },
  md: {
    light: '0 4px 8px -2px rgba(16, 24, 40, 0.10), 0 2px 4px -2px rgba(16, 24, 40, 0.06)',
    dark: '0 4px 8px -2px rgba(0, 0, 0, 0.50), 0 2px 4px -2px rgba(0, 0, 0, 0.40)',
  },
  lg: {
    light: '0 12px 16px -4px rgba(16, 24, 40, 0.08), 0 4px 6px -2px rgba(16, 24, 40, 0.03)',
    dark: '0 12px 16px -4px rgba(0, 0, 0, 0.55), 0 4px 6px -2px rgba(0, 0, 0, 0.40)',
  },
  xl: {
    light: '0 20px 24px -4px rgba(16, 24, 40, 0.08), 0 8px 8px -4px rgba(16, 24, 40, 0.03)',
    dark: '0 20px 24px -4px rgba(0, 0, 0, 0.60), 0 8px 8px -4px rgba(0, 0, 0, 0.45)',
  },
  '2xl': {
    light: '0 24px 48px -12px rgba(16, 24, 40, 0.18)',
    dark: '0 24px 48px -12px rgba(0, 0, 0, 0.70)',
  },
  glass: {
    light: '0 8px 32px 0 rgba(16, 185, 129, 0.12)',
    dark: '0 8px 32px 0 rgba(16, 185, 129, 0.20)',
  },
} as const;

export type Shadows = typeof shadows;
export type ShadowVariant = keyof typeof shadows;
