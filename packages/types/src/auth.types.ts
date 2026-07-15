// @reloop/types — Authentication and authorization payload interfaces

import type { Timestamp, UserRole } from './common.types';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: Timestamp;
}

export interface LoginCredentials {
  identifier: string; // email or phone
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

export interface OTPPayload {
  identifier: string; // email or phone
  code: string;
}
