import type {
  ListBooksParams,
  ListGamesParams,
  ListProjectsParams,
  ListRecipesParams,
} from "@/shared/api/types";

export const queryKeys = {
  auth: {
    session: ["auth", "session"] as const,
  },
  books: {
    all: ["books"] as const,
    list: (params: ListBooksParams) => ["books", "list", params] as const,
    detail: (id: string) => ["books", "detail", id] as const,
  },
  games: {
    all: ["games"] as const,
    list: (params: ListGamesParams) => ["games", "list", params] as const,
    detail: (id: string) => ["games", "detail", id] as const,
  },
  recipes: {
    all: ["recipes"] as const,
    list: (params: ListRecipesParams) => ["recipes", "list", params] as const,
    detail: (id: string) => ["recipes", "detail", id] as const,
  },
  colognes: ["colognes"] as const,
  projects: {
    all: ["projects"] as const,
    list: (params: ListProjectsParams) => ["projects", "list", params] as const,
    detail: (id: string) => ["projects", "detail", id] as const,
    tasks: (projectId: string) => ["projects", projectId, "tasks"] as const,
  },
  goals: {
    all: ["goals"] as const,
    year: (year: number) => ["goals", year] as const,
  },
  household: {
    all: ["household"] as const,
    people: ["household", "people"] as const,
    contacts: ["household", "contacts"] as const,
  },
};
