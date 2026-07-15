// @reloop/utils — Normalization helpers for unknown error values

import type { ApiError } from '@reloop/types';

/**
 * Narrows an unknown value to a partial ApiError shape.
 */
function isApiErrorLike(error: unknown): error is Partial<ApiError> {
  return typeof error === 'object' && error !== null;
}

/**
 * Extracts a human-readable message from any thrown/rejected value.
 */
export function parseApiError(error: unknown): string {
  if (typeof error === 'string') {
    return error;
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  if (isApiErrorLike(error) && typeof error.message === 'string') {
    return error.message;
  }
  return 'Something went wrong. Please try again.';
}

/**
 * Returns true when the error represents a network/connectivity failure.
 */
export function isNetworkError(error: unknown): boolean {
  if (isApiErrorLike(error) && error.code === 'NETWORK_ERROR') {
    return true;
  }
  const message = parseApiError(error).toLowerCase();
  return (
    message.includes('network') ||
    message.includes('failed to fetch') ||
    message.includes('timeout')
  );
}

/**
 * Returns true when the error represents an authentication/authorization failure.
 */
export function isAuthError(error: unknown): boolean {
  if (!isApiErrorLike(error)) {
    return false;
  }
  return (
    error.code === 'UNAUTHORIZED' ||
    error.code === 'FORBIDDEN' ||
    error.code === 'TOKEN_EXPIRED'
  );
}
