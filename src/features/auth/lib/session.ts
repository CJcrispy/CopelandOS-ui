import { tokenStorage } from "@/shared/lib/token-storage";

export function clearLocalSession(): void {
  tokenStorage.clearTokens();
}
