// @reloop/api — Shared API envelope + request configuration types

/**
 * Standard success envelope returned by the ReLoop backend.
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message: string;
  statusCode: number;
}

/**
 * Standard error envelope returned by the ReLoop backend.
 */
export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  };
  statusCode: number;
}

/**
 * Per-request behavioral flags consumed by the client + interceptors.
 */
export interface RequestConfig {
  requiresAuth?: boolean;
  showErrorToast?: boolean;
}
