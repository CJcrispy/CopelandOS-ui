"use client";

import { useQuery } from "@tanstack/react-query";

import { usersApi } from "@/shared/api/services/auth";
import { queryKeys } from "@/shared/api/query-keys";
import type { ListUsersParams } from "@/shared/api/types";

export function useUsers(params?: ListUsersParams) {
  return useQuery({
    queryKey: [...queryKeys.auth.session, "users", params] as const,
    queryFn: () => usersApi.list(params),
  });
}
