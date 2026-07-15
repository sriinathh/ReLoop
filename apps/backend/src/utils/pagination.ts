// @reloop/backend — Pagination utility helpers

import { PaginationQuery, PaginationMeta } from '../types';

// ─── Constants ────────────────────────────────────────────────────────────────

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

// ─── Parse Pagination ─────────────────────────────────────────────────────────

export interface ParsedPagination {
  page: number;
  limit: number;
  skip: number;
}

/**
 * Parses and sanitises pagination query parameters from an Express request query.
 */
export function parsePagination(query: PaginationQuery): ParsedPagination {
  const page = Math.max(1, parseInt(String(query.page ?? DEFAULT_PAGE), 10) || DEFAULT_PAGE);
  const limit = Math.min(
    MAX_LIMIT,
    Math.max(1, parseInt(String(query.limit ?? DEFAULT_LIMIT), 10) || DEFAULT_LIMIT),
  );
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

// ─── Build Pagination Meta ────────────────────────────────────────────────────

/**
 * Builds the pagination metadata object included in paginated API responses.
 */
export function buildPaginationMeta(
  total: number,
  page: number,
  limit: number,
): PaginationMeta {
  const totalPages = Math.ceil(total / limit);

  return {
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}
