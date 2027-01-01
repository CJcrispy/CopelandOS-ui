"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { recipesApi } from "@/shared/api/services/recipes";
import { queryKeys } from "@/shared/api/query-keys";
import type { ListRecipesParams, RecipeCreateRequest } from "@/shared/api/types";

export function useRecipes(params: ListRecipesParams) {
  return useQuery({
    queryKey: queryKeys.recipes.list(params),
    queryFn: () => recipesApi.list(params),
  });
}

export function useRecipe(id: string) {
  return useQuery({
    queryKey: queryKeys.recipes.detail(id),
    queryFn: () => recipesApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateRecipe() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: RecipeCreateRequest) => recipesApi.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.recipes.all });
    },
  });
}

export function useReplaceRecipe(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: RecipeCreateRequest) => recipesApi.replace(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.recipes.all });
    },
  });
}

export function useImportRecipe() {
  return useMutation({ mutationFn: (url: string) => recipesApi.import(url) });
}
