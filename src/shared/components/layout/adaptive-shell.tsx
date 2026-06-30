"use client";

import { useAuth } from "@/features/auth/context/auth-context";
import { AppShell } from "@/shared/components/layout/app-shell";
import { LoadingScreen } from "@/shared/components/loading-screen";
import { PublicShell } from "@/shared/components/layout/public-shell";

export function AdaptiveShell({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen message="Loading..." />;
  }

  if (isAuthenticated) {
    return <AppShell>{children}</AppShell>;
  }

  return <PublicShell>{children}</PublicShell>;
}
