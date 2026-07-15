// @reloop/config — Compile-time feature flags for phased rollout

export const FEATURE_FLAGS = {
  ENABLE_AI_SCANNER: false,
  ENABLE_LIVE_TRACKING: false,
  ENABLE_GAMIFICATION: false,
  ENABLE_B2B: false,
  ENABLE_OFFLINE_MODE: false,
  ENABLE_DARK_MODE: true,
} as const;

export type FeatureFlag = keyof typeof FEATURE_FLAGS;
