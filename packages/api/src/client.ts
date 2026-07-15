// @reloop/api — Configured axios client factory with auth interceptors

import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
} from 'axios';
import { createAuthInterceptor } from './interceptors';

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  getAccessToken?: () => string | null;
  onTokenRefresh?: () => Promise<string>;
  onLogout?: () => void;
}

/**
 * Thin, typed wrapper around an axios instance. Each verb resolves to the
 * parsed response body (`T`).
 */
export interface ApiClient {
  get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>;
  post<T = unknown>(
    url: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T>;
  put<T = unknown>(
    url: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T>;
  patch<T = unknown>(
    url: string,
    body?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T>;
  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>;
  /** Escape hatch for advanced use cases (uploads, cancellation, etc.). */
  instance: AxiosInstance;
}

const DEFAULT_TIMEOUT_MS = 30_000;

/**
 * Creates a configured axios client with ReLoop defaults and auth interceptors
 * wired in. Auth wiring is only attached when the relevant callbacks are
 * supplied, keeping unauthenticated (public) clients simple.
 */
export function createApiClient(config: ApiClientConfig): ApiClient {
  const {
    baseURL,
    timeout = DEFAULT_TIMEOUT_MS,
    getAccessToken,
    onTokenRefresh,
    onLogout,
  } = config;

  const instance = axios.create({
    baseURL,
    timeout,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (getAccessToken && onTokenRefresh && onLogout) {
    const interceptors = createAuthInterceptor(
      getAccessToken,
      onTokenRefresh,
      onLogout,
    );
    instance.interceptors.request.use(
      interceptors.onRequest,
      interceptors.onRequestError,
    );
    instance.interceptors.response.use(
      interceptors.onResponse,
      interceptors.onResponseError,
    );
  }

  return {
    async get<T = unknown>(
      url: string,
      requestConfig?: AxiosRequestConfig,
    ): Promise<T> {
      const response = await instance.get<T>(url, requestConfig);
      return response.data;
    },
    async post<T = unknown>(
      url: string,
      body?: unknown,
      requestConfig?: AxiosRequestConfig,
    ): Promise<T> {
      const response = await instance.post<T>(url, body, requestConfig);
      return response.data;
    },
    async put<T = unknown>(
      url: string,
      body?: unknown,
      requestConfig?: AxiosRequestConfig,
    ): Promise<T> {
      const response = await instance.put<T>(url, body, requestConfig);
      return response.data;
    },
    async patch<T = unknown>(
      url: string,
      body?: unknown,
      requestConfig?: AxiosRequestConfig,
    ): Promise<T> {
      const response = await instance.patch<T>(url, body, requestConfig);
      return response.data;
    },
    async delete<T = unknown>(
      url: string,
      requestConfig?: AxiosRequestConfig,
    ): Promise<T> {
      const response = await instance.delete<T>(url, requestConfig);
      return response.data;
    },
    instance,
  };
}
