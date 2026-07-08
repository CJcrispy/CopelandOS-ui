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
  profileError: string | null;
  login: (credentials: LoginCredentials) => Promise<User>;
  logout: () => Promise<void>;
  hasRole: (role: Role) => boolean;
  clearProfileError: () => void;
}

export type { LoginRequest };
