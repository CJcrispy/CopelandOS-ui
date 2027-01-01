"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/shared/api/query-keys";
import { colognesApi } from "@/shared/api/services/colognes";
import type { CologneRequest } from "@/shared/api/types";

/** Every bottle, newest first. The bottle page reads from this list too. */
export function useColognes() {
  return useQuery({ queryKey: queryKeys.colognes, queryFn: colognesApi.list });
}

/** Creates without an id, replaces with one. */
export function useSaveCologne(id?: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CologneRequest) =>
      id ? colognesApi.replace(id, body) : colognesApi.create(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.colognes }),
  });
}

export function useDeleteCologne() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => colognesApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.colognes }),
  });
}
