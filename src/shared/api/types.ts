import type { components } from "@/shared/api/generated/schema";

type Schemas = components["schemas"];

export type Visibility = Schemas["Visibility"];
export type ReadingStatus = Schemas["ReadingStatus"];
export type GameStatus = Schemas["GameStatus"];
export type BookGenre = Schemas["BookGenre"];
export type GameGenre = Schemas["GameGenre"];
export type Platform = Schemas["Platform"];
export type RecipeCategory = Schemas["RecipeCategory"];
export type Role = Schemas["Role"];
export type ProjectStatus = Schemas["ProjectStatus"];
export type ProjectPriority = Schemas["ProjectPriority"];
export type ProjectCategory = Schemas["ProjectCategory"];
export type TaskStatus = Schemas["TaskStatus"];
export type ContactCategory = Schemas["ContactCategory"];

export type LoginRequest = Schemas["LoginRequest"];
export type LoginResponse = Schemas["LoginResponse"];
export type ChangePasswordRequest = Schemas["ChangePasswordRequest"];
export type ErrorResponse = Schemas["ErrorResponse"];
export type ValidationError = Schemas["ValidationError"];
export type ApiResponse = Schemas["ApiResponse"];
export type PageMetadata = Schemas["PageMetadata"];

export type User = Schemas["User"];
export type UserCreateRequest = Schemas["UserCreateRequest"];
export type UserUpdateRequest = Schemas["UserUpdateRequest"];

export type Book = Schemas["Book"];
export type BookCreateRequest = Schemas["BookCreateRequest"];
export type BookUpdateRequest = Schemas["BookUpdateRequest"];
export type BookMatch = Schemas["BookMatch"];

export type Game = Schemas["Game"];
export type GameCreateRequest = Schemas["GameCreateRequest"];
export type GameUpdateRequest = Schemas["GameUpdateRequest"];
export type GameMatch = Schemas["GameMatch"];

export type Recipe = Schemas["Recipe"];
export type RecipeCreateRequest = Schemas["RecipeCreateRequest"];
export type RecipeIngredient = Schemas["RecipeIngredient"];
export type RecipeIngredientRequest = Schemas["RecipeIngredientRequest"];
export type RecipeImport = Schemas["RecipeImport"];

export type Photo = Schemas["Photo"];

export type Season = Schemas["Season"];
export type Cologne = Schemas["Cologne"];
export type CologneRequest = Schemas["CologneRequest"];

export type Goal = Schemas["Goal"];
export type GoalsCreateRequest = Schemas["GoalsCreateRequest"];
export type GoalUpdateRequest = Schemas["GoalUpdateRequest"];

export type Project = Schemas["Project"];
export type ProjectCreateRequest = Schemas["ProjectCreateRequest"];
export type ProjectUpdateRequest = Schemas["ProjectUpdateRequest"];
export type ProjectTask = Schemas["ProjectTask"];
export type ProjectTaskCreateRequest = Schemas["ProjectTaskCreateRequest"];
export type ProjectTaskUpdateRequest = Schemas["ProjectTaskUpdateRequest"];
export type ProjectLabel = Schemas["ProjectLabel"];
export type ProjectLabelCreateRequest = Schemas["ProjectLabelCreateRequest"];

export type Person = Schemas["Person"];
export type PersonRequest = Schemas["PersonRequest"];
export type Contact = Schemas["Contact"];
export type ContactRequest = Schemas["ContactRequest"];

export interface PageResponse<T> {
  content: T[];
  page: PageMetadata;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  message?: string | null;
  timestamp: string;
}

export interface PaginationParams {
  page?: number;
  size?: number;
  sort?: string[];
}

export interface ListBooksParams extends PaginationParams {
  title?: string;
  author?: string;
  genre?: BookGenre;
  readingStatus?: ReadingStatus;
}

export interface ListGamesParams extends PaginationParams {
  title?: string;
  genre?: GameGenre;
  platform?: Platform;
  gameStatus?: GameStatus;
}

export interface ListRecipesParams extends PaginationParams {
  category?: RecipeCategory;
  title?: string;
  ingredient?: string;
  owner?: string;
}

export interface ListProjectsParams extends PaginationParams {
  status?: ProjectStatus;
  priority?: ProjectPriority;
  category?: ProjectCategory;
  favorite?: boolean;
  title?: string;
  ownerId?: string;
}

export type ListUsersParams = PaginationParams;
