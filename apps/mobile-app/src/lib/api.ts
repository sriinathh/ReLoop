// @reloop/mobile-app — Axios API client with token interceptors via expo-secure-store
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const SECURE_STORE_ACCESS_TOKEN_KEY  = 'reloop_access_token';
const SECURE_STORE_REFRESH_TOKEN_KEY = 'reloop_refresh_token';

// ---------------------------------------------------------------------------
// Instance
// ---------------------------------------------------------------------------
const baseURL = process.env['EXPO_PUBLIC_API_URL'] ?? 'http://localhost:3000/api/v1';

export const apiClient: AxiosInstance = axios.create({
  baseURL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ---------------------------------------------------------------------------
// Request interceptor — attach access token from SecureStore
// ---------------------------------------------------------------------------
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    const token = await SecureStore.getItemAsync(SECURE_STORE_ACCESS_TOKEN_KEY);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ---------------------------------------------------------------------------
// Response interceptor — handle 401 token refresh
// ---------------------------------------------------------------------------
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // TODO: implement token refresh logic
      // const refreshToken = await SecureStore.getItemAsync(SECURE_STORE_REFRESH_TOKEN_KEY);
      // const { accessToken } = await refreshAccessToken(refreshToken);
      // await SecureStore.setItemAsync(SECURE_STORE_ACCESS_TOKEN_KEY, accessToken);
      // originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      // return apiClient(originalRequest);
    }

    return Promise.reject(error);
  },
);

// ---------------------------------------------------------------------------
// Token helpers (used by auth use-cases)
// ---------------------------------------------------------------------------
export async function persistTokens(accessToken: string, refreshToken: string): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(SECURE_STORE_ACCESS_TOKEN_KEY, accessToken),
    SecureStore.setItemAsync(SECURE_STORE_REFRESH_TOKEN_KEY, refreshToken),
  ]);
}

export async function clearTokens(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(SECURE_STORE_ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(SECURE_STORE_REFRESH_TOKEN_KEY),
  ]);
}
