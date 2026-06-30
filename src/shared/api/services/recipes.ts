import { apiRequest } from "@/shared/api/client";
import type {
  ListRecipesParams,
  PageResponse,
  Recipe,
  RecipeCategory,
  RecipeCategoryAddRequest,
  RecipeCreateRequest,
  RecipeIngredient,
  RecipeIngredientRequest,
  RecipeIngredientUpdateRequest,
  RecipeStep,
  RecipeStepRequest,
  RecipeStepUpdateRequest,
  RecipeUpdateRequest,
} from "@/shared/api/types";

export const recipesApi = {
  list(params?: ListRecipesParams) {
    return apiRequest<PageResponse<Recipe>>({
      method: "GET",
      url: "/recipes",
      params,
    });
  },

  getById(id: string) {
    return apiRequest<Recipe>({
      method: "GET",
      url: `/recipes/${id}`,
    });
  },

  create(body: RecipeCreateRequest) {
    return apiRequest<Recipe>({
      method: "POST",
      url: "/recipes",
      data: body,
    });
  },

  update(id: string, body: RecipeUpdateRequest) {
    return apiRequest<Recipe>({
      method: "PATCH",
      url: `/recipes/${id}`,
      data: body,
    });
  },

  remove(id: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/recipes/${id}`,
    });
  },

  addIngredient(recipeId: string, body: RecipeIngredientRequest) {
    return apiRequest<RecipeIngredient>({
      method: "POST",
      url: `/recipes/${recipeId}/ingredients`,
      data: body,
    });
  },

  updateIngredient(
    recipeId: string,
    ingredientId: string,
    body: RecipeIngredientUpdateRequest,
  ) {
    return apiRequest<RecipeIngredient>({
      method: "PATCH",
      url: `/recipes/${recipeId}/ingredients/${ingredientId}`,
      data: body,
    });
  },

  removeIngredient(recipeId: string, ingredientId: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/recipes/${recipeId}/ingredients/${ingredientId}`,
    });
  },

  addStep(recipeId: string, body: RecipeStepRequest) {
    return apiRequest<RecipeStep>({
      method: "POST",
      url: `/recipes/${recipeId}/steps`,
      data: body,
    });
  },

  updateStep(recipeId: string, stepId: string, body: RecipeStepUpdateRequest) {
    return apiRequest<RecipeStep>({
      method: "PATCH",
      url: `/recipes/${recipeId}/steps/${stepId}`,
      data: body,
    });
  },

  removeStep(recipeId: string, stepId: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/recipes/${recipeId}/steps/${stepId}`,
    });
  },

  addCategory(recipeId: string, body: RecipeCategoryAddRequest) {
    return apiRequest<Recipe>({
      method: "POST",
      url: `/recipes/${recipeId}/categories`,
      data: body,
    });
  },

  removeCategory(recipeId: string, category: RecipeCategory) {
    return apiRequest<Recipe>({
      method: "DELETE",
      url: `/recipes/${recipeId}/categories/${category}`,
    });
  },
};
