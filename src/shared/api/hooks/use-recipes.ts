"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { recipesApi } from "@/shared/api/services/recipes";
import { queryKeys } from "@/shared/api/query-keys";
import type {
  ListRecipesParams,
  RecipeCategory,
  RecipeCategoryAddRequest,
  RecipeCreateRequest,
  RecipeIngredientRequest,
  RecipeIngredientUpdateRequest,
  RecipeStepRequest,
  RecipeStepUpdateRequest,
  RecipeUpdateRequest,
} from "@/shared/api/types";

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

export function useUpdateRecipe(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: RecipeUpdateRequest) => recipesApi.update(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.recipes.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.recipes.all });
    },
  });
}

export function useRecipeIngredients(recipeId: string) {
  const queryClient = useQueryClient();

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.recipes.detail(recipeId) });

  return {
    add: useMutation({
      mutationFn: (body: RecipeIngredientRequest) =>
        recipesApi.addIngredient(recipeId, body),
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: ({
        ingredientId,
        body,
      }: {
        ingredientId: string;
        body: RecipeIngredientUpdateRequest;
      }) => recipesApi.updateIngredient(recipeId, ingredientId, body),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (ingredientId: string) =>
        recipesApi.removeIngredient(recipeId, ingredientId),
      onSuccess: invalidate,
    }),
  };
}

export function useRecipeSteps(recipeId: string) {
  const queryClient = useQueryClient();

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.recipes.detail(recipeId) });

  return {
    add: useMutation({
      mutationFn: (body: RecipeStepRequest) => recipesApi.addStep(recipeId, body),
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: ({ stepId, body }: { stepId: string; body: RecipeStepUpdateRequest }) =>
        recipesApi.updateStep(recipeId, stepId, body),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (stepId: string) => recipesApi.removeStep(recipeId, stepId),
      onSuccess: invalidate,
    }),
  };
}

export function useRecipeCategories(recipeId: string) {
  const queryClient = useQueryClient();

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.recipes.detail(recipeId) });

  return {
    add: useMutation({
      mutationFn: (body: RecipeCategoryAddRequest) =>
        recipesApi.addCategory(recipeId, body),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (category: RecipeCategory) =>
        recipesApi.removeCategory(recipeId, category),
      onSuccess: invalidate,
    }),
  };
}
