import { apiRequest } from "@/shared/api/client";
import type {
  ListRecipesParams,
  PageResponse,
  Recipe,
  RecipeCreateRequest,
  RecipeImport,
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

  /** Full replacement: anything left out is cleared. */
  replace(id: string, body: RecipeCreateRequest) {
    return apiRequest<Recipe>({
      method: "PUT",
      url: `/recipes/${id}`,
      data: body,
    });
  },

  /** Reads a recipe from a web page. Nothing is saved. */
  import(url: string) {
    return apiRequest<RecipeImport>({
      method: "POST",
      url: "/recipes/import",
      data: { url },
    });
  },
};
