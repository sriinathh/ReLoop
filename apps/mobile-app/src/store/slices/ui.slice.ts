// @reloop/mobile-app — Redux slice for global UI state (loading, toasts, modals)
import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

export interface UiState {
  isGlobalLoading: boolean;
  toasts: Toast[];
  activeModal: string | null;
}

const initialState: UiState = {
  isGlobalLoading: false,
  toasts: [],
  activeModal: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showGlobalLoader(state) {
      state.isGlobalLoading = true;
    },
    hideGlobalLoader(state) {
      state.isGlobalLoading = false;
    },
    addToast(state, action: PayloadAction<Toast>) {
      state.toasts.push(action.payload);
    },
    removeToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    setActiveModal(state, action: PayloadAction<string>) {
      state.activeModal = action.payload;
    },
    clearModal(state) {
      state.activeModal = null;
    },
  },
});

export const {
  showGlobalLoader,
  hideGlobalLoader,
  addToast,
  removeToast,
  setActiveModal,
  clearModal,
} = uiSlice.actions;
export default uiSlice.reducer;
