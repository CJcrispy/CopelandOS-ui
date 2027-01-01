"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { gamesApi } from "@/shared/api/services/games";
import { queryKeys } from "@/shared/api/query-keys";
import type { GameCreateRequest, GameUpdateRequest, ListGamesParams } from "@/shared/api/types";

export function useGames(params: ListGamesParams) {
  return useQuery({
    queryKey: queryKeys.games.list(params),
    queryFn: () => gamesApi.list(params),
  });
}

export function useGame(id: string) {
  return useQuery({
    queryKey: queryKeys.games.detail(id),
    queryFn: () => gamesApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateGame() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: GameCreateRequest) => gamesApi.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.games.all });
    },
  });
}

export function useUpdateGame(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: GameUpdateRequest) => gamesApi.update(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.games.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.games.all });
    },
  });
}

export function useLookupGames() {
  return useMutation({ mutationFn: (q: string) => gamesApi.lookup(q) });
}
