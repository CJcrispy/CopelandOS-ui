"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useAuth } from "@/features/auth/context/auth-context";
import { LoadingScreen } from "@/shared/components/loading-screen";
import { buildLoginUrl } from "@/shared/lib/auth-session";
import { ROUTES } from "@/shared/constants/routes";
import type { Role } from "@/shared/types/user";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: Role;
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isAuthenticated, isLoading, hasRole } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      const query = searchParams.toString();
      const returnPath = query ? `${pathname}?${query}` : pathname;
      router.replace(buildLoginUrl(returnPath));
      return;
    }

    if (requiredRole && !hasRole(requiredRole)) {
      router.replace(ROUTES.unauthorized);
    }
  }, [
    isAuthenticated,
    isLoading,
    requiredRole,
    hasRole,
    router,
    pathname,
    searchParams,
  ]);

  if (isLoading) {
    return <LoadingScreen message="Checking authentication..." />;
  }

  if (!isAuthenticated) {
    return <LoadingScreen message="Redirecting to login..." />;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return <LoadingScreen message="Checking permissions..." />;
  }

  return <>{children}</>;
}
