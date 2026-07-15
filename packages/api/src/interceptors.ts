// @reloop/api — Axios auth interceptor factory (request + response)

import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';

/**
 * Bundle of interceptor handlers produced by {@link createAuthInterceptor}.
 * Register these on an axios instance's request/response interceptor chains.
 */
export interface AuthInterceptors {
  onRequest: (
    config: InternalAxiosRequestConfig,
  ) => InternalAxiosRequestConfig;
  onRequestError: (error: unknown) => Promise<never>;
  onResponse: (response: AxiosResponse) => AxiosResponse;
  onResponseError: (error: AxiosError) => Promise<never>;
}

/**
 * Builds auth-aware axios interceptors:
 * - request: injects the `Authorization: Bearer <token>` header when a token
 *   is available.
 * - response: on `401`, attempts a single token refresh (TODO) and logs the
 *   user out when refresh is not possible.
 */
export function createAuthInterceptor(
  getAccessToken: () => string | null,
  onTokenRefresh: () => Promise<string>,
  onLogout: () => void,
): AuthInterceptors {
  return {
    onRequest(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
      const token = getAccessToken();
      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
      }
      return config;
    },

    onRequestError(error: unknown): Promise<never> {
      return Promise.reject(error);
    },

    onResponse(response: AxiosResponse): AxiosResponse {
      return response;
    },

    async onResponseError(error: AxiosError): Promise<never> {
      if (error.response?.status === 401) {
        // TODO: implement single-flight refresh + request replay:
        //   const token = await onTokenRefresh();
        //   retry original request with the new token.
        // For the foundation phase we simply log the user out.
        onLogout();
        void onTokenRefresh;
      }
      return Promise.reject(error);
    },
  };
}
