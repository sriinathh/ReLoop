// @reloop/mobile-app — Composed root provider tree: Redux > Persist > Query > Theme
import React from 'react';

import { QueryProvider } from './QueryProvider';
import { ReduxProvider } from './ReduxProvider';
import { ThemeProvider } from './ThemeProvider';

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * AppProviders composes all top-level providers in the correct dependency order:
 *  Redux (and PersistGate) → React Query → Theme (reads Redux state)
 */
export function AppProviders({ children }: AppProvidersProps): React.JSX.Element {
  return (
    <ReduxProvider>
      <QueryProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </QueryProvider>
    </ReduxProvider>
  );
}

export { ThemeProvider, useAppTheme } from './ThemeProvider';
export { ReduxProvider } from './ReduxProvider';
export { QueryProvider } from './QueryProvider';
