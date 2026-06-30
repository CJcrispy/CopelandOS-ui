import { apiRequest } from "@/shared/api/client";
import type {
  Game,
  GameCreateRequest,
  GameUpdateRequest,
  ListGamesParams,
  PageResponse,
} from "@/shared/api/types";

export const gamesApi = {
  list(params?: ListGamesParams) {
    return apiRequest<PageResponse<Game>>({
      method: "GET",
      url: "/games",
      params,
    });
  },

  getById(id: string) {
    return apiRequest<Game>({
      method: "GET",
      url: `/games/${id}`,
    });
  },

  create(body: GameCreateRequest) {
    return apiRequest<Game>({
      method: "POST",
      url: "/games",
      data: body,
    });
  },

  update(id: string, body: GameUpdateRequest) {
    return apiRequest<Game>({
      method: "PATCH",
      url: `/games/${id}`,
      data: body,
    });
  },

  remove(id: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/games/${id}`,
    });
  },
};
