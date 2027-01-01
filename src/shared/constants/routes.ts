export const ROUTES = {
  home: "/",
  login: "/login",
  dashboard: "/dashboard",
  collections: {
    root: "/collections",
    books: "/collections/books",
    games: "/collections/games",
    recipes: "/collections/recipes",
    colognes: "/collections/colognes",
    book: (id: string) => `/collections/books/${id}`,
    game: (id: string) => `/collections/games/${id}`,
    recipe: (id: string) => `/collections/recipes/${id}`,
    cologne: (id: string) => `/collections/colognes/${id}`,
  },
  calendar: "/calendar",
  goals: "/goals",
  household: "/household",
  projects: {
    root: "/projects",
    detail: (id: string) => `/projects/${id}`,
  },
  profile: "/profile",
  settings: "/settings",
  users: "/users",
  developer: "/developer",
  unauthorized: "/unauthorized",
} as const;

/** @deprecated Use ROUTES.collections.books */
export const LEGACY_BOOKS = "/books";
/** @deprecated Use ROUTES.collections.games */
export const LEGACY_GAMES = "/games";
/** @deprecated Use ROUTES.collections.recipes */
export const LEGACY_RECIPES = "/recipes";

export const PUBLIC_ROUTES = [
  ROUTES.home,
  ROUTES.login,
  ROUTES.collections.root,
  ROUTES.collections.books,
  ROUTES.collections.games,
  ROUTES.collections.recipes,
  ROUTES.collections.colognes,
] as const;

export const AUTHENTICATED_ROUTES = [
  ROUTES.dashboard,
  ROUTES.calendar,
  ROUTES.goals,
  ROUTES.household,
  ROUTES.projects.root,
  ROUTES.profile,
  ROUTES.settings,
] as const;

export const OWNER_ROUTES = [ROUTES.users, ROUTES.developer] as const;
