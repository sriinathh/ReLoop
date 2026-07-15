// @reloop/theme — Motion tokens for Framer Motion + Reanimated

/**
 * Shared motion tokens. `duration` values are in milliseconds. `easing` values
 * are cubic-bezier tuples that are compatible with both Framer Motion
 * (`ease` arrays) and React Native Reanimated easing helpers. `transition`
 * presets bundle a duration + easing for common interaction patterns.
 */
export const animations = {
  duration: {
    instant: 0,
    fast: 150,
    normal: 250,
    slow: 400,
    slower: 600,
  },
  easing: {
    linear: [0, 0, 1, 1],
    easeIn: [0.4, 0, 1, 1],
    easeOut: [0, 0, 0.2, 1],
    easeInOut: [0.4, 0, 0.2, 1],
    spring: [0.34, 1.56, 0.64, 1],
  },
  transition: {
    fade: {
      duration: 250,
      easing: [0, 0, 0.2, 1],
    },
    slide: {
      duration: 400,
      easing: [0.4, 0, 0.2, 1],
    },
    scale: {
      duration: 150,
      easing: [0.34, 1.56, 0.64, 1],
    },
  },
} as const;

export type Animations = typeof animations;
export type EasingTuple = readonly [number, number, number, number];
