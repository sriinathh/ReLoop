// @reloop/types — Generic API request/response envelope types

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string; // ISO 8601
}

export interface ApiError {
  success: false;
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string; // ISO 8601
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export type SortDirection = 'asc' | 'desc';

export interface SortParams {
  sortBy: string;
  direction: SortDirection;
}

export type FilterParams = Record<string, string | number | boolean | undefined>;
