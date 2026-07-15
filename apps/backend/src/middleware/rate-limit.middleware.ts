// @reloop/backend — Rate limiting middleware using express-rate-limit

import rateLimit from 'express-rate-limit';

// ─── Global Rate Limit ────────────────────────────────────────────────────────

/** Applied to all routes — generous limit to prevent abuse */
export const globalRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later.',
    code: 'RATE_LIMIT_EXCEEDED',
  },
});

// ─── Auth Rate Limit ──────────────────────────────────────────────────────────

/** Stricter limit for auth endpoints (login, register, forgot-password) */
export const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.',
    code: 'AUTH_RATE_LIMIT_EXCEEDED',
  },
});

// ─── API Rate Limit ───────────────────────────────────────────────────────────

/** Standard API rate limit for authenticated endpoints */
export const apiRateLimit = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'API rate limit exceeded, please slow down.',
    code: 'API_RATE_LIMIT_EXCEEDED',
  },
});
