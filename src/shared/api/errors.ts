import type { AxiosError } from "axios";

import type { ErrorResponse, ValidationError } from "@/shared/api/types";

export class ApiRequestError extends Error {
  readonly status: number;
  readonly error: string;
  readonly path?: string;
  readonly fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    error: string,
    options?: {
      path?: string;
      fieldErrors?: Record<string, string>;
    },
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.error = error;
    this.path = options?.path;
    this.fieldErrors = options?.fieldErrors;
  }

  static fromAxios(error: unknown): ApiRequestError {
    if (!isAxiosError(error)) {
      return new ApiRequestError(
        error instanceof Error ? error.message : "An unexpected error occurred.",
        500,
        "Internal Server Error",
      );
    }

    const status = error.response?.status ?? 500;
    const payload = error.response?.data;

    if (isValidationError(payload)) {
      return new ApiRequestError(payload.message, payload.status, payload.error, {
        path: payload.path,
        fieldErrors: payload.fieldErrors,
      });
    }

    if (isErrorResponse(payload)) {
      return new ApiRequestError(payload.message, payload.status, payload.error, {
        path: payload.path,
        fieldErrors: payload.fieldErrors,
      });
    }

    return new ApiRequestError(
      error.message || "Request failed.",
      status,
      error.response?.statusText || "Error",
    );
  }

  getFieldError(field: string) {
    return this.fieldErrors?.[field];
  }

  getFieldErrorMessages() {
    if (!this.fieldErrors) return [];
    return Object.entries(this.fieldErrors).map(([field, message]) => `${field}: ${message}`);
  }
}

function isAxiosError(error: unknown): error is AxiosError {
  return typeof error === "object" && error !== null && "isAxiosError" in error;
}

function isValidationError(payload: unknown): payload is ValidationError {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "fieldErrors" in payload &&
    typeof (payload as ValidationError).fieldErrors === "object"
  );
}

function isErrorResponse(payload: unknown): payload is ErrorResponse {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    "status" in payload &&
    "error" in payload
  );
}

export function getApiErrorMessage(error: unknown, fallback = "Something went wrong.") {
  if (error instanceof ApiRequestError) {
    const fieldMessages = error.getFieldErrorMessages();
    if (fieldMessages.length > 0) {
      return fieldMessages.join(" ");
    }
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

/** Retry outages, but not definite answers such as 404. 408 and 429 mean "try again". */
export function shouldRetryQuery(failureCount: number, error: unknown) {
  const isDefinite =
    error instanceof ApiRequestError &&
    error.status >= 400 &&
    error.status < 500 &&
    error.status !== 408 &&
    error.status !== 429;
  return !isDefinite && failureCount < 3;
}
