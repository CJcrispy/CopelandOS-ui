"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";

import type { AuthContextValue, LoginCredentials } from "@/features/auth/types";
import { clearLocalSession } from "@/features/auth/lib/session";
import { authApi, usersApi } from "@/shared/api";
import { ApiRequestError, getApiErrorMessage } from "@/shared/api/errors";
import { buildLoginUrl, isPublicPath } from "@/shared/lib/auth-session";
import { tokenStorage } from "@/shared/lib/token-storage";
import type { Role, User } from "@/shared/types/user";
import { userHasRole } from "@/shared/types/user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type CurrentUserResult =
  | { status: "success"; user: User }
  | { status: "unauthorized" }
  | { status: "error"; message: string };

async function fetchCurrentUser(): Promise<CurrentUserResult> {
  try {
    const user = await usersApi.getMe();
    return { status: "success", user };
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 401) {
      return { status: "unauthorized" };
    }

    return {
      status: "error",
      message: getApiErrorMessage(error, "Your profile could not be loaded."),
    };
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [profileError, setProfileError] = useState<string | null>(null);

  const clearProfileError = useCallback(() => {
    setProfileError(null);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      const token = tokenStorage.getAccessToken();

      if (!token) {
        if (!cancelled) setIsLoading(false);
        return;
      }

      const result = await fetchCurrentUser();

      if (cancelled) return;

      if (result.status === "success") {
        setUser(result.user);
        setProfileError(null);
        setIsLoading(false);
        return;
      }

      clearLocalSession();
      setUser(null);

      if (result.status === "unauthorized") {
        setProfileError(null);

        if (!isPublicPath(pathname)) {
          router.replace(buildLoginUrl(pathname));
        }
      } else {
        setProfileError(result.message);
      }

      setIsLoading(false);
    }

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, [pathname, router]);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      setProfileError(null);

      const response = await authApi.login({
        username: credentials.username,
        password: credentials.password,
      });

      tokenStorage.setTokens(response.accessToken);
      // An expired session skips logout, so the previous user's data may still be cached.
      queryClient.clear();

      const result = await fetchCurrentUser();

      if (result.status === "success") {
        setUser(result.user);
        return result.user;
      }

      clearLocalSession();
      setUser(null);

      if (result.status === "unauthorized") {
        throw new Error("Signed in, but your session was rejected. Please try again.");
      }

      throw new Error(result.message);
    },
    [queryClient],
  );

  const logout = useCallback(async () => {
    clearLocalSession();
    queryClient.clear();
    setUser(null);
    setProfileError(null);
  }, [queryClient]);

  const hasRole = useCallback((role: Role) => userHasRole(user, role), [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      profileError,
      login,
      logout,
      hasRole,
      clearProfileError,
    }),
    [user, isLoading, profileError, login, logout, hasRole, clearProfileError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
