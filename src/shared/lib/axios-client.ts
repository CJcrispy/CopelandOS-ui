import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import type { ErrorResponse, LoginResponse } from "@/shared/api/types";
import { API_BASE_URL } from "@/shared/lib/api-config";
import { buildLoginUrl, isPublicPath } from "@/shared/lib/auth-session";
import { tokenStorage } from "@/shared/lib/token-storage";

export { API_BASE_URL, API_URL } from "@/shared/lib/api-config";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

/**
 * Each refresh token works once, so the lock lets one request in one tab renew it while the
 * others wait and then use the new one.
 */
async function renewSession() {
  await navigator.locks.request("copelandos-session", async () => {
    if (!tokenStorage.needsRenewal()) return;
    try {
      const { data } = await axios.post<LoginResponse>(
        `${API_BASE_URL}/auth/refresh`,
        { refreshToken: tokenStorage.getRefreshToken() },
        { timeout: 30000 },
      );
      tokenStorage.setTokens(data);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) endSession();
      throw error;
    }
  });
}

function endSession() {
  tokenStorage.clearTokens();
  const { pathname, search } = window.location;
  if (!isPublicPath(pathname)) window.location.assign(buildLoginUrl(pathname + search));
}

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Before the request and not after a 401: public lists answer an expired login with
    // only the public items, and no error.
    if (config.url !== "/auth/login" && tokenStorage.needsRenewal())
      await renewSession();

    const token = tokenStorage.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

apiClient.interceptors.response.use(undefined, (error: AxiosError) => {
  // A wrong password is also a 401, but doesn't mean the session is over.
  if (error.response?.status === 401 && !error.config?.url?.startsWith("/auth/")) {
    endSession();
  }
  return Promise.reject(error);
});

export type ApiError = AxiosError<ErrorResponse>;
