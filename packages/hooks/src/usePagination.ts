// @reloop/hooks — usePagination: page/limit state management

import { useCallback, useState } from 'react';

export interface UsePaginationOptions {
  initialPage?: number;
  pageSize?: number;
}

export interface UsePaginationResult {
  page: number;
  limit: number;
  nextPage: () => void;
  prevPage: () => void;
  goToPage: (page: number) => void;
  reset: () => void;
}

/**
 * Manages 1-based pagination state (current page + page size) with guarded
 * navigation helpers.
 */
export function usePagination(
  options: UsePaginationOptions = {},
): UsePaginationResult {
  const { initialPage = 1, pageSize = 10 } = options;
  const [page, setPage] = useState<number>(initialPage);

  const nextPage = useCallback(() => setPage((p) => p + 1), []);
  const prevPage = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
  const goToPage = useCallback((target: number) => {
    setPage(Math.max(1, target));
  }, []);
  const reset = useCallback(() => setPage(initialPage), [initialPage]);

  return { page, limit: pageSize, nextPage, prevPage, goToPage, reset };
}
