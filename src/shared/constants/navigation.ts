import { ROUTES } from "./routes";

export const APP_NAME = "CopelandOS";

export const COLLECTION_NAV_ITEMS = [
  { title: "Books", href: ROUTES.collections.books, icon: "BookOpen" },
  { title: "Games", href: ROUTES.collections.games, icon: "Gamepad2" },
  { title: "Cookbook", href: ROUTES.collections.recipes, icon: "ChefHat" },
  { title: "Cologne", href: ROUTES.collections.colognes, icon: "SprayCan" },
  {
    title: "Projects",
    href: ROUTES.projects.root,
    icon: "FolderKanban",
    authOnly: true,
  },
] as const;

export const PUBLIC_COLLECTION_NAV_ITEMS = COLLECTION_NAV_ITEMS.filter(
  (item) => !("authOnly" in item && item.authOnly),
);

export const PUBLIC_NAV_ITEMS = [
  { title: "Home", href: ROUTES.home, icon: "Home" },
  { title: "Collections", href: ROUTES.collections.root, icon: "Library" },
] as const;

export const AUTH_NAV_ITEMS = [
  { title: "Home", href: ROUTES.dashboard, icon: "Home" },
  { title: "Household", href: ROUTES.household, icon: "HeartHandshake" },
  { title: "Projects", href: ROUTES.projects.root, icon: "FolderKanban" },
  ...PUBLIC_COLLECTION_NAV_ITEMS,
  { title: "Goals", href: ROUTES.goals, icon: "Target" },
  { title: "Calendar", href: ROUTES.calendar, icon: "Calendar" },
] as const;

/** The phone tab bar. Everything else is in the drawer behind the avatar. */
export const MOBILE_TAB_ITEMS = [
  { title: "Home", href: ROUTES.dashboard, icon: "Home" },
  { title: "Collections", href: ROUTES.collections.root, icon: "Library" },
  { title: "Goals", href: ROUTES.goals, icon: "Target" },
  { title: "Household", href: ROUTES.household, icon: "HeartHandshake" },
  { title: "Calendar", href: ROUTES.calendar, icon: "Calendar" },
] as const;

export const OWNER_NAV_ITEMS = [
  {
    title: "Users",
    href: ROUTES.users,
    icon: "Users",
    ownerOnly: true,
  },
  {
    title: "Developer",
    href: ROUTES.developer,
    icon: "Code",
    ownerOnly: true,
  },
] as const;

/** @deprecated Use OWNER_NAV_ITEMS */
export const OWNER_NAV_ITEM = OWNER_NAV_ITEMS[0];

export const TOKEN_STORAGE_KEY = "copelandos_access_token";
export const REFRESH_TOKEN_STORAGE_KEY = "copelandos_refresh_token";
export const TOKEN_EXPIRY_STORAGE_KEY = "copelandos_token_expiry";
export const ACCENT_STORAGE_KEY = "copelandos_accent";
