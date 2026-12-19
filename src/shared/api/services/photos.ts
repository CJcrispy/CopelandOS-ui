import { apiRequest } from "@/shared/api/client";
import type { Photo } from "@/shared/api/types";

export const photosApi = {
  upload(photo: Blob) {
    return apiRequest<Photo>({
      method: "POST",
      url: "/photos",
      data: photo,
      headers: { "Content-Type": "image/jpeg" },
    });
  },
};
