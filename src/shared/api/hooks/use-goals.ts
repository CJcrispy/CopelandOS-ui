"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { queryKeys } from "@/shared/api/query-keys";
import { goalsApi } from "@/shared/api/services/goals";
import type { Goal } from "@/shared/api/types";

export function useGoals(year: number) {
  return useQuery({
    queryKey: queryKeys.goals.year(year),
    queryFn: () => goalsApi.list(year),
  });
}

function useGoalsInvalidation() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: queryKeys.goals.all });
}

export function useAddGoals(year: number) {
  return useMutation({
    mutationFn: (titles: string[]) => goalsApi.create({ year, titles }),
    onSuccess: useGoalsInvalidation(),
  });
}

export function useShuffleGoals(year: number) {
  return useMutation({
    mutationFn: () => goalsApi.shuffle(year),
    onSuccess: useGoalsInvalidation(),
  });
}

export function useUpdateGoal() {
  return useMutation({
    mutationFn: ({ id, title, done }: Goal) => goalsApi.replace(id, { title, done }),
    onSuccess: useGoalsInvalidation(),
  });
}

export function useDeleteGoal() {
  return useMutation({
    mutationFn: (id: string) => goalsApi.remove(id),
    onSuccess: useGoalsInvalidation(),
  });
}
