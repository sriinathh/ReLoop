// @reloop/constants — Persistent storage key identifiers

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'reloop.access_token',
  REFRESH_TOKEN: 'reloop.refresh_token',
  USER_DATA: 'reloop.user_data',
  THEME: 'reloop.theme',
  LANGUAGE: 'reloop.language',
  FCM_TOKEN: 'reloop.fcm_token',
  ONBOARDING_COMPLETED: 'reloop.onboarding_completed',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
