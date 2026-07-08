function requireApiUrl(): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!apiUrl) {
    throw new Error(
      "NEXT_PUBLIC_API_URL is not set. Add it to .env.local for local development or configure it in your deployment environment (e.g. Vercel).",
    );
  }

  return apiUrl.replace(/\/+$/, "");
}

/** Backend origin without a trailing slash, e.g. http://localhost:8080 */
export const API_URL = requireApiUrl();

/** Axios base URL including the /api prefix, e.g. http://localhost:8080/api */
export const API_BASE_URL = `${API_URL}/api`;
