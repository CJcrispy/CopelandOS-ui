import type { Role, User } from "@/shared/api/types";

export type { User, Role };

export interface AuthTokens {
  accessToken: string;
}

export function userHasRole(user: User | null | undefined, role: Role) {
  return user?.roles.includes(role) ?? false;
}

export function getPrimaryRole(user: User | null | undefined): Role | null {
  if (!user?.roles.length) return null;
  if (user.roles.includes("OWNER")) return "OWNER";
  if (user.roles.includes("MEMBER")) return "MEMBER";
  return user.roles[0] ?? null;
}
