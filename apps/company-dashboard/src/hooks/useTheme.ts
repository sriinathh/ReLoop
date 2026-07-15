// @reloop/company-dashboard â€” Theme management hook
'use client';

import { useAppSelector } from './useAppSelector';
import { useAppDispatch } from './useAppDispatch';
import { setTheme, type ThemeMode } from '@/store/slices/ui.slice';

// TODO: Persist theme preference to localStorage / cookie
// TODO: Detect and respect system prefers-color-scheme on first load
// TODO: Sync dark class on <html> element when theme changes

export function useTheme() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.ui.theme);

  const changeTheme = (mode: ThemeMode) => {
    dispatch(setTheme(mode));
  };

  const toggleTheme = () => {
    dispatch(setTheme(theme === 'dark' ? 'light' : 'dark'));
  };

  return {
    theme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
    changeTheme,
    toggleTheme,
  };
}

