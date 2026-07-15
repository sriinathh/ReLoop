// @reloop/hooks — useInfiniteScroll: IntersectionObserver-driven loading

import { useEffect, useRef, useState, type RefObject } from 'react';

export interface UseInfiniteScrollOptions {
  onLoadMore: () => void;
  threshold?: number;
  hasMore: boolean;
}

export interface UseInfiniteScrollResult {
  ref: RefObject<HTMLDivElement | null>;
  isLoading: boolean;
}

/**
 * Observes a sentinel element and invokes `onLoadMore` when it scrolls into
 * view, while `hasMore` is true. Attach the returned `ref` to a sentinel div
 * placed at the end of the list.
 */
export function useInfiniteScroll(
  options: UseInfiniteScrollOptions,
): UseInfiniteScrollResult {
  const { onLoadMore, threshold = 0.1, hasMore } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setIsLoading(true);
          onLoadMore();
          setIsLoading(false);
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onLoadMore, threshold, hasMore]);

  return { ref, isLoading };
}
