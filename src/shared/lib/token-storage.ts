import {
  REFRESH_TOKEN_STORAGE_KEY,
  TOKEN_STORAGE_KEY,
} from "@/shared/constants/navigation";

const isBrowser = () => typeof window !== "undefined";

function getStorage(): Storage | null {
  if (!isBrowser()) return null;
  return window.localStorage;
}

export const tokenStorage = {
  getAccessToken(): string | null {
    return getStorage()?.getItem(TOKEN_STORAGE_KEY) ?? null;
  },

  setAccessToken(token: string): void {
    getStorage()?.setItem(TOKEN_STORAGE_KEY, token);
  },

  getRefreshToken(): string | null {
    return getStorage()?.getItem(REFRESH_TOKEN_STORAGE_KEY) ?? null;
  },

  setRefreshToken(token: string): void {
    getStorage()?.setItem(REFRESH_TOKEN_STORAGE_KEY, token);
  },

  setTokens(accessToken: string, refreshToken?: string): void {
    this.setAccessToken(accessToken);
    if (refreshToken) {
      this.setRefreshToken(refreshToken);
    }
  },

  clearTokens(): void {
    const storage = getStorage();
    storage?.removeItem(TOKEN_STORAGE_KEY);
    storage?.removeItem(REFRESH_TOKEN_STORAGE_KEY);
  },

  hasAccessToken(): boolean {
    return Boolean(this.getAccessToken());
  },
};
