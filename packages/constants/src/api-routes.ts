// @reloop/constants — Centralized /api/v1 route definitions

const API_PREFIX = '/api/v1' as const;

export const API_ROUTES = {
  AUTH: {
    LOGIN: `${API_PREFIX}/auth/login`,
    REGISTER: `${API_PREFIX}/auth/register`,
    LOGOUT: `${API_PREFIX}/auth/logout`,
    REFRESH: `${API_PREFIX}/auth/refresh`,
    SEND_OTP: `${API_PREFIX}/auth/otp/send`,
    VERIFY_OTP: `${API_PREFIX}/auth/otp/verify`,
    FORGOT_PASSWORD: `${API_PREFIX}/auth/password/forgot`,
    RESET_PASSWORD: `${API_PREFIX}/auth/password/reset`,
    ME: `${API_PREFIX}/auth/me`,
  },
  USERS: {
    BASE: `${API_PREFIX}/users`,
    BY_ID: (id: string) => `${API_PREFIX}/users/${id}`,
    ADDRESSES: (id: string) => `${API_PREFIX}/users/${id}/addresses`,
  },
  PARTNERS: {
    BASE: `${API_PREFIX}/partners`,
    BY_ID: (id: string) => `${API_PREFIX}/partners/${id}`,
    AVAILABILITY: (id: string) => `${API_PREFIX}/partners/${id}/availability`,
  },
  COMPANIES: {
    BASE: `${API_PREFIX}/companies`,
    BY_ID: (id: string) => `${API_PREFIX}/companies/${id}`,
  },
  PICKUPS: {
    BASE: `${API_PREFIX}/pickups`,
    BY_ID: (id: string) => `${API_PREFIX}/pickups/${id}`,
    ASSIGN: (id: string) => `${API_PREFIX}/pickups/${id}/assign`,
    STATUS: (id: string) => `${API_PREFIX}/pickups/${id}/status`,
    RATING: (id: string) => `${API_PREFIX}/pickups/${id}/rating`,
  },
  SCANNER: {
    BASE: `${API_PREFIX}/scanner`,
    ANALYZE: `${API_PREFIX}/scanner/analyze`,
  },
  WALLET: {
    BASE: `${API_PREFIX}/wallet`,
    TRANSACTIONS: `${API_PREFIX}/wallet/transactions`,
    WITHDRAW: `${API_PREFIX}/wallet/withdraw`,
  },
  ECO_POINTS: {
    BASE: `${API_PREFIX}/eco-points`,
    REDEEM: `${API_PREFIX}/eco-points/redeem`,
  },
  REWARDS: {
    BASE: `${API_PREFIX}/rewards`,
    BY_ID: (id: string) => `${API_PREFIX}/rewards/${id}`,
  },
  PRICING: {
    BASE: `${API_PREFIX}/pricing`,
    RULES: `${API_PREFIX}/pricing/rules`,
  },
  NOTIFICATIONS: {
    BASE: `${API_PREFIX}/notifications`,
    READ: (id: string) => `${API_PREFIX}/notifications/${id}/read`,
    READ_ALL: `${API_PREFIX}/notifications/read-all`,
  },
  SUPPORT: {
    BASE: `${API_PREFIX}/support`,
    TICKETS: `${API_PREFIX}/support/tickets`,
    TICKET_BY_ID: (id: string) => `${API_PREFIX}/support/tickets/${id}`,
  },
  BLOG: {
    BASE: `${API_PREFIX}/blog`,
    BY_SLUG: (slug: string) => `${API_PREFIX}/blog/${slug}`,
  },
  ANALYTICS: {
    BASE: `${API_PREFIX}/analytics`,
    OVERVIEW: `${API_PREFIX}/analytics/overview`,
  },
  ADMIN: {
    BASE: `${API_PREFIX}/admin`,
    USERS: `${API_PREFIX}/admin/users`,
    PARTNERS: `${API_PREFIX}/admin/partners`,
    PICKUPS: `${API_PREFIX}/admin/pickups`,
  },
} as const;
