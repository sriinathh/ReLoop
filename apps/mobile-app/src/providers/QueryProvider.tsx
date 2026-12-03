// @reloop/mobile-app — React Query provider with project-wide defaults
import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

import { queryClient } from '@/lib/queryClient';

interface QueryProviderProps {
  children: React.ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps): React.JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>{children as any}</QueryClientProvider>
  );
}
