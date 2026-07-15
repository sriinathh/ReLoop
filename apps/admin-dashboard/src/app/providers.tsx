// @reloop/admin-dashboard — Client-side providers composition
'use client';

import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { store } from '@/store';
import { queryClient } from '@/lib/queryClient';
import { lightTheme } from '@/lib/muiTheme';

// TODO: Add emotion SSR cache (createEmotionCache) for MUI + Next.js SSR support
// TODO: Add dynamic theme switching connected to Redux ui.theme state
// TODO: Add @reloop/theme provider when package is built

interface ProvidersProps {
  readonly children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={lightTheme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </QueryClientProvider>
    </ReduxProvider>
  );
}
