// @reloop/mobile-app — ThemeProvider that bridges Redux color scheme to a React context
import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme as useDeviceColorScheme } from 'react-native';

import { useAppSelector } from '@/hooks/useAppSelector';
import { lightTheme, darkTheme } from '@/theme';
import type { AppTheme } from '@/theme';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------
const ThemeContext = createContext<AppTheme | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------
interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps): React.JSX.Element {
  const colorScheme = useAppSelector((state) => state.theme.colorScheme);
  const deviceScheme = useDeviceColorScheme();

  const resolvedTheme = useMemo<AppTheme>(() => {
    if (colorScheme === 'dark') return darkTheme;
    if (colorScheme === 'light') return lightTheme;
    // 'system' — follow device
    return deviceScheme === 'dark' ? darkTheme : lightTheme;
  }, [colorScheme, deviceScheme]);

  return (
    <ThemeContext.Provider value={resolvedTheme}>{children}</ThemeContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useAppTheme(): AppTheme {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useAppTheme must be used inside <ThemeProvider>');
  }
  return ctx;
}
