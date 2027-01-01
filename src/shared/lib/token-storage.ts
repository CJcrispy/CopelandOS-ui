import {
  REFRESH_TOKEN_STORAGE_KEY,
  TOKEN_EXPIRY_STORAGE_KEY,
  TOKEN_STORAGE_KEY,
} from "@/shared/constants/navigation";
import type { LoginResponse } from "@/shared/api/types";

/** Renew a little early, so a token can't expire on its way to the server. */
const RENEW_BEFORE_MS = 60_000;

const isBrowser = () => typeof window !== "undefined";

function getStorage(): Storage | null {
  if (!isBrowser()) return null;
  return window.localStorage;
}

export const tokenStorage = {
  getAccessToken(): string | null {
    return getStorage()?.getItem(TOKEN_STORAGE_KEY) ?? null;
  },

  getRefreshToken(): string | null {
    return getStorage()?.getItem(REFRESH_TOKEN_STORAGE_KEY) ?? null;
  },

  setTokens({ accessToken, refreshToken, expiresIn }: LoginResponse): void {
    const storage = getStorage();
    storage?.setItem(TOKEN_STORAGE_KEY, accessToken);
    storage?.setItem(REFRESH_TOKEN_STORAGE_KEY, refreshToken);
    // Measured on this device's clock, which may differ from the server's.
    storage?.setItem(TOKEN_EXPIRY_STORAGE_KEY, String(Date.now() + expiresIn * 1000));
  },

  needsRenewal(): boolean {
    const expiry = Number(getStorage()?.getItem(TOKEN_EXPIRY_STORAGE_KEY));
    return Boolean(this.getRefreshToken()) && Date.now() > expiry - RENEW_BEFORE_MS;
  },

  clearTokens(): void {
    const storage = getStorage();
    storage?.removeItem(TOKEN_STORAGE_KEY);
    storage?.removeItem(REFRESH_TOKEN_STORAGE_KEY);
    storage?.removeItem(TOKEN_EXPIRY_STORAGE_KEY);
  },

  hasAccessToken(): boolean {
    return Boolean(this.getAccessToken());
  },
};
