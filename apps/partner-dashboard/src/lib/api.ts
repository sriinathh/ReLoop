// @reloop/partner-dashboard — Axios API client instance
import axios, { type AxiosInstance } from 'axios';

// TODO: Replace with @reloop/api createApiClient factory when package is built

export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    // TODO: Inject accessToken from Redux store
    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // TODO: Handle 401 → refresh token → retry
    return Promise.reject(error);
  },
);
