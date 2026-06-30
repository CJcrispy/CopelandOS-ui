export type { User, Role, AuthTokens } from "./user";
export { userHasRole, getPrimaryRole } from "./user";

export interface NavItem {
  title: string;
  href: string;
  icon: string;
  ownerOnly?: boolean;
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  badge?: string;
  meta?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  type?: "event" | "reminder" | "deadline";
}

export type CollectionType = "books" | "games" | "recipes";
