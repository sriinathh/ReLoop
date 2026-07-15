// @reloop/mobile-app — Store barrel: exports store, types, and all slice actions
export { store, persistor } from './store';
export type { RootState, AppDispatch } from './store';

// Auth slice
export {
  setCredentials,
  clearCredentials,
  setLoading as setAuthLoading,
  setError as setAuthError,
} from './slices/auth.slice';
export type { AuthState, SetCredentialsPayload } from './slices/auth.slice';

// User slice
export {
  setProfile,
  updateProfile,
  setAddresses,
  clearUser,
  setLoading as setUserLoading,
  setError as setUserError,
} from './slices/user.slice';
export type { UserState, UserProfile, UserAddress } from './slices/user.slice';

// Theme slice
export { setColorScheme, setLanguage } from './slices/theme.slice';
export type { ThemeState, ColorScheme } from './slices/theme.slice';

// UI slice
export {
  showGlobalLoader,
  hideGlobalLoader,
  addToast,
  removeToast,
  setActiveModal,
  clearModal,
} from './slices/ui.slice';
export type { UiState, Toast, ToastVariant } from './slices/ui.slice';

// Notification slice
export {
  setUnreadCount,
  setFcmToken,
  addNotification,
  markAsRead,
  markAllAsRead,
} from './slices/notification.slice';
export type { NotificationState, AppNotification } from './slices/notification.slice';
