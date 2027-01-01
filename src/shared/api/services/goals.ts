import { apiRequest } from "@/shared/api/client";
import type { Goal, GoalsCreateRequest, GoalUpdateRequest } from "@/shared/api/types";

const URL = "/goals";

export const goalsApi = {
  list(year: number) {
    return apiRequest<Goal[]>({ method: "GET", url: URL, params: { year } });
  },

  create(body: GoalsCreateRequest) {
    return apiRequest<Goal[]>({ method: "POST", url: URL, data: body });
  },

  /** Deals every goal of that year to a new random square. */
  shuffle(year: number) {
    return apiRequest<Goal[]>({
      method: "POST",
      url: `${URL}/shuffle`,
      params: { year },
    });
  },

  replace(id: string, body: GoalUpdateRequest) {
    return apiRequest<Goal>({ method: "PUT", url: `${URL}/${id}`, data: body });
  },

  remove(id: string) {
    return apiRequest<void>({ method: "DELETE", url: `${URL}/${id}` });
  },
};
