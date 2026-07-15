// @reloop/backend — Common backend type definitions

import { Request } from 'express';

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PaginationQuery {
  page?: string | number;
  limit?: string | number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// ─── Sorting ──────────────────────────────────────────────────────────────────

export interface SortQuery {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ─── Filtering ────────────────────────────────────────────────────────────────

export interface FilterQuery {
  search?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  [key: string]: unknown;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface AuthenticatedUser {
  id: string;
  role: string;
  email?: string;
}

export interface AuthRequest extends Request {
  user: AuthenticatedUser;
}

// ─── API Response ─────────────────────────────────────────────────────────────

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data: T;
  meta?: PaginationMeta;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
  timestamp: string;
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

// ─── JWT Payload ──────────────────────────────────────────────────────────────

export interface JwtPayload {
  sub: string;
  role: string;
  email?: string;
  iat?: number;
  exp?: number;
}

// ─── File Upload ──────────────────────────────────────────────────────────────

export interface UploadedFile {
  fieldname: string;
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}
