// @reloop/mobile-app — React Query QueryClient singleton with project-wide defaults
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:            30_000,   // 30 seconds
      gcTime:               300_000,  // 5 minutes
      retry:                2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
