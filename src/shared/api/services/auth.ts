import { apiRequest } from "@/shared/api/client";
import type {
  ChangePasswordRequest,
  ListUsersParams,
  LoginRequest,
  LoginResponse,
  PageResponse,
  User,
} from "@/shared/api/types";

export const authApi = {
  login(body: LoginRequest) {
    return apiRequest<LoginResponse>(
      {
        method: "POST",
        url: "/auth/login",
        data: body,
      },
      { unwrap: false },
    );
  },

  changePassword(body: ChangePasswordRequest) {
    return apiRequest<void>({
      method: "POST",
      url: "/auth/change-password",
      data: body,
    });
  },
};

export const usersApi = {
  list(params?: ListUsersParams) {
    return apiRequest<PageResponse<User>>({
      method: "GET",
      url: "/users",
      params,
    });
  },

  getMe() {
    return apiRequest<User>({
      method: "GET",
      url: "/users/me",
    });
  },

  getById(id: string) {
    return apiRequest<User>({
      method: "GET",
      url: `/users/${id}`,
    });
  },
};
