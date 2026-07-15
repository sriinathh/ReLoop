// @reloop/config — Zod schemas for validating environment variables

import { z } from 'zod';

/**
 * Backend (Node/server) environment variable schema.
 * TODO: extend with real service credentials as features are implemented.
 */
export const backendEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(1),
  JWT_ACCESS_EXPIRY: z.string().default('15m'),
  JWT_REFRESH_EXPIRY: z.string().default('7d'),
  CORS_ORIGIN: z.string().default('*'),
});

/**
 * Frontend (web/mobile) environment variable schema.
 * Only values safe to expose to the client belong here.
 * TODO: extend with real public keys as features are implemented.
 */
export const frontendEnvSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
  NEXT_PUBLIC_APP_ENV: z
    .enum(['development', 'staging', 'production'])
    .default('development'),
});

export type BackendEnv = z.infer<typeof backendEnvSchema>;
export type FrontendEnv = z.infer<typeof frontendEnvSchema>;
