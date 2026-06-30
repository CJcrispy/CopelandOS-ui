"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import type { AuthContextValue, LoginCredentials } from "@/features/auth/types";
import { clearLocalSession } from "@/features/auth/lib/session";
import { authApi, usersApi } from "@/shared/api";
import { getUserIdFromToken } from "@/shared/lib/jwt";
import { tokenStorage } from "@/shared/lib/token-storage";
import type { Role, User } from "@/shared/types/user";
import { userHasRole } from "@/shared/types/user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function resolveUserFromToken(token: string): Promise<User | null> {
  const userId = getUserIdFromToken(token);
  if (!userId) return null;

  try {
    return await usersApi.getById(userId);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      const token = tokenStorage.getAccessToken();

      if (!token) {
        if (!cancelled) setIsLoading(false);
        return;
      }

      const resolvedUser = await resolveUserFromToken(token);

      if (cancelled) return;

      if (!resolvedUser) {
        clearLocalSession();
        setUser(null);
      } else {
        setUser(resolvedUser);
      }

      setIsLoading(false);
    }

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const response = await authApi.login({
      username: credentials.username,
      password: credentials.password,
    });

    tokenStorage.setTokens(response.accessToken);
    const resolvedUser = await resolveUserFromToken(response.accessToken);

    if (!resolvedUser) {
      clearLocalSession();
      throw new Error("Signed in, but the user profile could not be loaded.");
    }

    setUser(resolvedUser);
  }, []);

  const logout = useCallback(async () => {
    clearLocalSession();
    setUser(null);
  }, []);

  const hasRole = useCallback((role: Role) => userHasRole(user, role), [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      login,
      logout,
      hasRole,
    }),
    [user, isLoading, login, logout, hasRole],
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
