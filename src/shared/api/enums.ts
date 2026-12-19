import type {
  BookGenre,
  ContactCategory,
  GameGenre,
  GameStatus,
  Platform,
  ProjectCategory,
  ProjectPriority,
  ProjectStatus,
  ReadingStatus,
  RecipeCategory,
  Role,
  Season,
  TaskStatus,
  Visibility,
} from "@/shared/api/types";

export const VISIBILITY_OPTIONS: Visibility[] = ["PUBLIC", "PRIVATE", "FAMILY"];
export const READING_STATUS_OPTIONS: ReadingStatus[] = [
  "WANT_TO_READ",
  "READING",
  "COMPLETED",
  "PAUSED",
  "ABANDONED",
];
export const GAME_STATUS_OPTIONS: GameStatus[] = [
  "WISHLIST",
  "BACKLOG",
  "PLAYING",
  "COMPLETED",
  "ONE_HUNDRED_PERCENT",
  "DROPPED",
];
export const BOOK_GENRE_OPTIONS: BookGenre[] = [
  "FANTASY",
  "SCIENCE_FICTION",
  "MYSTERY",
  "ROMANCE",
  "HISTORY",
  "BIOGRAPHY",
  "PROGRAMMING",
  "MANGA",
  "COMIC",
  "HORROR",
  "THRILLER",
  "OTHER",
];
export const GAME_GENRE_OPTIONS: GameGenre[] = [
  "ACTION",
  "ADVENTURE",
  "RPG",
  "SHOOTER",
  "PLATFORMER",
  "PUZZLE",
  "FIGHTING",
  "STRATEGY",
  "SIMULATION",
  "HORROR",
  "SPORTS",
  "RACING",
  "OTHER",
];
export const PLATFORM_OPTIONS: Platform[] = [
  "PC",
  "STEAM",
  "PS5",
  "PS4",
  "XBOX_SERIES",
  "XBOX_ONE",
  "SWITCH",
  "MOBILE",
];
export const RECIPE_CATEGORY_OPTIONS: RecipeCategory[] = [
  "BREAKFAST",
  "LUNCH",
  "DINNER",
  "DESSERT",
  "SNACK",
  "DRINK",
  "HOLIDAY",
  "VEGETARIAN",
  "QUICK_MEAL",
];
export const PROJECT_STATUS_OPTIONS: ProjectStatus[] = [
  "IDEA",
  "PLANNING",
  "IN_PROGRESS",
  "ON_HOLD",
  "BLOCKED",
  "COMPLETED",
  "ARCHIVED",
];
export const PROJECT_PRIORITY_OPTIONS: ProjectPriority[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
export const PROJECT_CATEGORY_OPTIONS: ProjectCategory[] = [
  "SOFTWARE",
  "HOME",
  "ENGINEERING",
  "DIY",
  "ELECTRONICS",
  "PRINTING_3D",
  "COSPLAY",
  "WOODWORKING",
  "AUTOMOTIVE",
  "PERSONAL",
  "OTHER",
];
export const TASK_STATUS_OPTIONS: TaskStatus[] = ["TODO", "IN_PROGRESS", "REVIEW", "DONE"];
export const CONTACT_CATEGORY_OPTIONS: ContactCategory[] = [
  "DOCTOR",
  "DENTIST",
  "PHARMACY",
  "SCHOOL",
  "CHILDCARE",
  "EMERGENCY",
  "HOME_SERVICE",
  "OTHER",
];
export const SEASON_OPTIONS: Season[] = ["SPRING", "SUMMER", "FALL", "WINTER"];
export const ROLE_OPTIONS: Role[] = ["OWNER", "MEMBER", "GUEST"];

export function formatEnumLabel(value: string) {
  return value
    .split("_")
    .map((part) =>
      /^(PC|PS\d|RPG|MMO|FPS)$/.test(part) ? part : part.charAt(0) + part.slice(1).toLowerCase(),
    )
    .join(" ");
}

export function enumToFilterOptions<T extends string>(values: readonly T[]) {
  return values.map((value) => ({
    label: formatEnumLabel(value),
    value,
  }));
}
