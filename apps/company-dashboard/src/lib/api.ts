// @reloop/company-dashboard â€” Axios API client instance
import axios, { type AxiosInstance } from 'axios';

// TODO: Replace with @reloop/api createApiClient factory when package is built

export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10_000,
  withCredentials: true,
});

// TODO: Inject auth token from Redux store or cookie
apiClient.interceptors.request.use(
  (config) => {
    // TODO: Get accessToken from store and attach: config.headers.Authorization = `Bearer ${token}`
    return config;
  },
  (error) => Promise.reject(error),
);

// TODO: Handle 401 â†’ refresh token â†’ retry original request
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // TODO: Implement token refresh logic
    return Promise.reject(error);
  },
);

