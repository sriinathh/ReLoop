// @reloop/company-dashboard — UI state Redux slice
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark' | 'system';

interface LoadingStates {
  [key: string]: boolean;
}

export interface UIState {
  sidebarOpen: boolean;
  theme: ThemeMode;
  loadingStates: LoadingStates;
  notificationCount: number;
}

const initialState: UIState = {
  sidebarOpen: true,
  theme: 'light',
  loadingStates: {},
  notificationCount: 0,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    setLoadingState: (
      state,
      action: PayloadAction<{ key: string; value: boolean }>,
    ) => {
      state.loadingStates[action.payload.key] = action.payload.value;
    },
    setNotificationCount: (state, action: PayloadAction<number>) => {
      state.notificationCount = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setLoadingState,
  setNotificationCount,
} = uiSlice.actions;
export default uiSlice.reducer;

