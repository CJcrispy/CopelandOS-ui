import type { LoginRequest } from "@/shared/api/types";
import type { Role, User } from "@/shared/types/user";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  hasRole: (role: Role) => boolean;
}

export type { LoginRequest };
