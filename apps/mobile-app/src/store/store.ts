// @reloop/mobile-app — Redux store configuration with Redux Persist
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import * as SecureStore from 'expo-secure-store';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import type { Storage } from 'redux-persist';

import authReducer from './slices/auth.slice';
import notificationReducer from './slices/notification.slice';
import themeReducer from './slices/theme.slice';
import uiReducer from './slices/ui.slice';
import userReducer from './slices/user.slice';

// ---------------------------------------------------------------------------
// Secure storage adapter compatible with redux-persist
// ---------------------------------------------------------------------------
const secureStoreAdapter: Storage = {
  getItem: (key: string): Promise<string | null> => {
    return SecureStore.getItemAsync(key);
  },
  setItem: (key: string, value: string): Promise<void> => {
    return SecureStore.setItemAsync(key, value);
  },
  removeItem: (key: string): Promise<void> => {
    return SecureStore.deleteItemAsync(key);
  },
};

// ---------------------------------------------------------------------------
// Persist configs
// ---------------------------------------------------------------------------
const authPersistConfig = {
  key: 'auth',
  storage: secureStoreAdapter,
  whitelist: ['isAuthenticated', 'accessToken', 'refreshToken', 'userId', 'role'],
};

const themePersistConfig = {
  key: 'theme',
  storage: secureStoreAdapter,
};

// ---------------------------------------------------------------------------
// Root reducer
// ---------------------------------------------------------------------------
const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  user: userReducer,
  theme: persistReducer(themePersistConfig, themeReducer),
  ui: uiReducer,
  notification: notificationReducer,
});

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
