// @reloop/mobile-app — Redux slice for theme and language preferences
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ColorScheme = 'light' | 'dark' | 'system';

export interface ThemeState {
  colorScheme: ColorScheme;
  language: string;
}

const initialState: ThemeState = {
  colorScheme: 'system',
  language: 'en',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setColorScheme(state, action: PayloadAction<ColorScheme>) {
      state.colorScheme = action.payload;
    },
    setLanguage(state, action: PayloadAction<string>) {
      state.language = action.payload;
    },
  },
});

export const { setColorScheme, setLanguage } = themeSlice.actions;
export default themeSlice.reducer;
