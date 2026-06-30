import type { AxiosRequestConfig } from "axios";

import { ApiRequestError } from "@/shared/api/errors";
import type { ApiEnvelope } from "@/shared/api/types";
import { apiClient } from "@/shared/lib/axios-client";

function buildQueryParams(params?: Record<string, unknown>) {
  if (!params) return undefined;

  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;

    if (Array.isArray(value)) {
      value.forEach((item) => query.append(key, String(item)));
      continue;
    }

    query.set(key, String(value));
  }

  return query;
}

export async function apiRequest<T>(
  config: AxiosRequestConfig,
  options?: { unwrap?: boolean },
): Promise<T> {
  const shouldUnwrap = options?.unwrap ?? true;

  try {
    const response = await apiClient.request<T | ApiEnvelope<T>>({
      ...config,
      params: config.params,
      paramsSerializer: () => {
        const query = buildQueryParams(config.params as Record<string, unknown>);
        return query?.toString() ?? "";
      },
    });

    if (response.status === 204) {
      return undefined as T;
    }

    const payload = response.data;

    if (shouldUnwrap && isApiEnvelope(payload)) {
      return payload.data as T;
    }

    return payload as T;
  } catch (error) {
    throw ApiRequestError.fromAxios(error);
  }
}

function isApiEnvelope<T>(payload: unknown): payload is ApiEnvelope<T> {
  return typeof payload === "object" && payload !== null && "success" in payload;
}
