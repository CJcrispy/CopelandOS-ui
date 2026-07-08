import { ROUTES } from "@/shared/constants/routes";

const PUBLIC_PATH_PREFIXES = ["/", ROUTES.login, "/collections", "/books", "/games", "/recipes"];

export function buildLoginUrl(returnPath: string): string {
  const safePath = sanitizeReturnUrl(returnPath);
  if (!safePath || safePath === ROUTES.login) {
    return ROUTES.login;
  }
  return `${ROUTES.login}?returnUrl=${encodeURIComponent(safePath)}`;
}

export function sanitizeReturnUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (!url.startsWith("/") || url.startsWith("//")) return null;
  if (url.startsWith(ROUTES.login)) return null;
  return url;
}

export function resolvePostLoginPath(
  returnUrl: string | null | undefined,
  options?: { mustChangePassword?: boolean },
): string {
  if (options?.mustChangePassword) {
    return ROUTES.settings;
  }

  return sanitizeReturnUrl(returnUrl) ?? ROUTES.dashboard;
}

export function isPublicPath(pathname: string): boolean {
  if (pathname === ROUTES.home) return true;
  if (pathname.startsWith("/collections")) return true;
  if (pathname === ROUTES.login) return true;
  if (PUBLIC_PATH_PREFIXES.some((path) => path !== "/" && pathname.startsWith(path))) {
    return true;
  }
  return ["/books", "/games", "/recipes"].includes(pathname);
}
