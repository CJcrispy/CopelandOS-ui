import { apiRequest } from "@/shared/api/client";
import type { Cologne, CologneRequest } from "@/shared/api/types";

const URL = "/colognes";

export const colognesApi = {
  list() {
    return apiRequest<Cologne[]>({ method: "GET", url: URL });
  },

  create(body: CologneRequest) {
    return apiRequest<Cologne>({ method: "POST", url: URL, data: body });
  },

  /** Full replacement: fields left out are cleared. */
  replace(id: string, body: CologneRequest) {
    return apiRequest<Cologne>({ method: "PUT", url: `${URL}/${id}`, data: body });
  },

  remove(id: string) {
    return apiRequest<void>({ method: "DELETE", url: `${URL}/${id}` });
  },
};
