// @reloop/backend — Consistent API response helpers

import { Response } from 'express';
import { PaginationMeta, ApiSuccessResponse, ApiErrorResponse } from '../types';

// ─── Success Response ─────────────────────────────────────────────────────────

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
  meta?: PaginationMeta,
): Response<ApiSuccessResponse<T>> {
  const body: ApiSuccessResponse<T> = {
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
    ...(meta && { meta }),
  };

  return res.status(statusCode).json(body);
}

// ─── Error Response ───────────────────────────────────────────────────────────

export function sendError(
  res: Response,
  message = 'Internal Server Error',
  statusCode = 500,
  code?: string,
  errors?: Record<string, string[]>,
): Response<ApiErrorResponse> {
  const body: ApiErrorResponse = {
    success: false,
    message,
    timestamp: new Date().toISOString(),
    ...(code && { code }),
    ...(errors && { errors }),
  };

  return res.status(statusCode).json(body);
}
