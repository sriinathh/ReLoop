// @reloop/mobile-app — Hook providing resolved theme tokens (colors, typography, isDark)
import { useAppTheme } from '@/providers/ThemeProvider';
import type { AppTheme } from '@/theme';

export type UseThemeReturn = AppTheme & { isDark: boolean };

export function useTheme(): UseThemeReturn {
  const theme = useAppTheme();
  return { ...theme, isDark: theme.dark };
}
