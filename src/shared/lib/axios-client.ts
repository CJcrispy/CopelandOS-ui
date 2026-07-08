import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

import type { ErrorResponse } from "@/shared/api/types";
import { API_BASE_URL } from "@/shared/lib/api-config";
import { tokenStorage } from "@/shared/lib/token-storage";

export { API_BASE_URL, API_URL } from "@/shared/lib/api-config";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = tokenStorage.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

export type ApiError = AxiosError<ErrorResponse>;
