// @reloop/theme — Material UI (v5) theme config factory for ReLoop
//
// NOTE: `@mui/material/styles` is a *peer dependency* of the consuming app,
// NOT of this package. We deliberately do NOT import `createTheme` here.
// Instead we export a plain, serializable `ThemeOptions`-shaped config object
// that apps pass directly to MUI's `createTheme(...)`:
//
//   import { createTheme } from '@mui/material/styles';
//   import { createReLoopMuiTheme } from '@reloop/theme';
//   const theme = createTheme(createReLoopMuiTheme('light'));

import { colors, darkPalette, lightPalette, type ThemeMode } from './colors';
import { typography } from './typography';
import { borderRadius } from './spacing';

/**
 * Loosely-typed MUI theme options shape. We avoid depending on the `@mui`
 * type packages here so the theme package stays framework-agnostic; the shape
 * is intentionally structural and accepted by `createTheme`.
 */
export interface ReLoopMuiThemeConfig {
  palette: Record<string, unknown>;
  shape: { borderRadius: number };
  typography: Record<string, unknown>;
  components: Record<string, unknown>;
}

/**
 * Builds a ReLoop-branded MUI theme configuration for the given color mode.
 * The returned object is meant to be passed straight into `createTheme`.
 */
export function createReLoopMuiTheme(mode: ThemeMode): ReLoopMuiThemeConfig {
  const semantic = mode === 'dark' ? darkPalette : lightPalette;

  return {
    palette: {
      mode,
      primary: {
        light: colors.primary[400],
        main: colors.primary[500],
        dark: colors.primary[700],
        contrastText: colors.common.white,
      },
      error: {
        main: colors.error[500],
        dark: colors.error[700],
        contrastText: colors.common.white,
      },
      warning: {
        main: colors.warning[500],
        dark: colors.warning[700],
        contrastText: colors.common.white,
      },
      success: {
        main: colors.success[500],
        dark: colors.success[700],
        contrastText: colors.common.white,
      },
      info: {
        main: colors.info[500],
        dark: colors.info[700],
        contrastText: colors.common.white,
      },
      background: {
        default: semantic.background,
        paper: semantic.surface,
      },
      divider: semantic.border,
      text: {
        primary: semantic.text.primary,
        secondary: semantic.text.secondary,
        disabled: semantic.text.disabled,
      },
    },
    shape: {
      borderRadius: borderRadius.md,
    },
    typography: {
      fontFamily: `${typography.fontFamily.primary}, system-ui, sans-serif`,
      fontWeightLight: typography.fontWeight.light,
      fontWeightRegular: typography.fontWeight.regular,
      fontWeightMedium: typography.fontWeight.medium,
      fontWeightBold: typography.fontWeight.bold,
      button: {
        textTransform: 'none',
        fontWeight: typography.fontWeight.semiBold,
      },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: borderRadius.md,
            textTransform: 'none',
            fontWeight: typography.fontWeight.semiBold,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: borderRadius.lg,
            border: `1px solid ${semantic.border}`,
            backgroundImage: 'none',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: borderRadius.full,
            fontWeight: typography.fontWeight.medium,
          },
        },
      },
      MuiTextField: {
        defaultProps: { variant: 'outlined', size: 'small' },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: borderRadius.md,
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  };
}
