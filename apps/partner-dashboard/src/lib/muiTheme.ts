// @reloop/partner-dashboard — MUI theme configuration
import { createTheme, type Theme } from '@mui/material/styles';

// TODO: Import createReLoopMuiTheme from @reloop/theme when package is built

export const lightTheme: Theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#10B981', dark: '#059669', contrastText: '#FFFFFF' },
    background: { default: '#F9FAFB', paper: '#FFFFFF' },
  },
  typography: { fontFamily: 'var(--font-poppins), Poppins, sans-serif' },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 500 } } },
  },
});

export const darkTheme: Theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#10B981', dark: '#059669', contrastText: '#FFFFFF' },
    background: { default: '#0F172A', paper: '#1E293B' },
  },
  typography: { fontFamily: 'var(--font-poppins), Poppins, sans-serif' },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 500 } } },
  },
});
