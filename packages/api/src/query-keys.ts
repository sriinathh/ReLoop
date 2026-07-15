// @reloop/api — Centralized React Query key factory for all API domains

/**
 * Canonical, type-safe query-key factory. Each domain exposes hierarchical
 * keys so consumers can invalidate at any granularity (list, detail, etc.).
 */
export const QUERY_KEYS = {
  auth: {
    all: ['auth'] as const,
    session: () => [...QUERY_KEYS.auth.all, 'session'] as const,
    profile: () => [...QUERY_KEYS.auth.all, 'profile'] as const,
  },
  users: {
    all: ['users'] as const,
    list: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.users.all, 'list', params] as const,
    detail: (id: string) => [...QUERY_KEYS.users.all, 'detail', id] as const,
  },
  pickups: {
    all: ['pickups'] as const,
    list: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.pickups.all, 'list', params] as const,
    detail: (id: string) => [...QUERY_KEYS.pickups.all, 'detail', id] as const,
  },
  wallet: {
    all: ['wallet'] as const,
    balance: () => [...QUERY_KEYS.wallet.all, 'balance'] as const,
    transactions: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.wallet.all, 'transactions', params] as const,
  },
  ecoPoints: {
    all: ['ecoPoints'] as const,
    balance: () => [...QUERY_KEYS.ecoPoints.all, 'balance'] as const,
    history: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.ecoPoints.all, 'history', params] as const,
  },
  rewards: {
    all: ['rewards'] as const,
    list: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.rewards.all, 'list', params] as const,
    detail: (id: string) => [...QUERY_KEYS.rewards.all, 'detail', id] as const,
  },
  pricing: {
    all: ['pricing'] as const,
    list: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.pricing.all, 'list', params] as const,
  },
  notifications: {
    all: ['notifications'] as const,
    list: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.notifications.all, 'list', params] as const,
    unreadCount: () =>
      [...QUERY_KEYS.notifications.all, 'unreadCount'] as const,
  },
  support: {
    all: ['support'] as const,
    tickets: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.support.all, 'tickets', params] as const,
    ticket: (id: string) => [...QUERY_KEYS.support.all, 'ticket', id] as const,
  },
  blog: {
    all: ['blog'] as const,
    list: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.blog.all, 'list', params] as const,
    post: (slug: string) => [...QUERY_KEYS.blog.all, 'post', slug] as const,
  },
  analytics: {
    all: ['analytics'] as const,
    dashboard: (params?: Record<string, unknown>) =>
      [...QUERY_KEYS.analytics.all, 'dashboard', params] as const,
  },
  categories: {
    all: ['categories'] as const,
    list: () => [...QUERY_KEYS.categories.all, 'list'] as const,
  },
} as const;

export type QueryKeys = typeof QUERY_KEYS;
