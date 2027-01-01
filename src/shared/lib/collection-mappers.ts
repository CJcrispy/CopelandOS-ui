import type {
  Book,
  Game,
  ListBooksParams,
  ListGamesParams,
  ListProjectsParams,
  ListRecipesParams,
  Recipe,
} from "@/shared/api/types";
import { formatEnumLabel } from "@/shared/api/enums";
import type { CollectionItem } from "@/shared/types";

export function bookToCollectionItem(book: Book): CollectionItem {
  return {
    id: book.id,
    title: book.title,
    subtitle: book.author || book.subtitle || undefined,
    imageUrl: book.coverImage ?? undefined,
    badge: formatEnumLabel(book.readingStatus),
    meta: formatEnumLabel(book.genre),
  };
}

export function gameToCollectionItem(game: Game): CollectionItem {
  return {
    id: game.id,
    title: game.title,
    subtitle: formatEnumLabel(game.platform),
    imageUrl: game.coverImage ?? undefined,
    badge: formatEnumLabel(game.gameStatus),
    meta: formatEnumLabel(game.genre),
  };
}

export function recipeToCollectionItem(recipe: Recipe): CollectionItem {
  return {
    id: recipe.id,
    title: recipe.title,
    subtitle: recipe.description ?? undefined,
    badge: recipe.categories[0] ? formatEnumLabel(recipe.categories[0]) : undefined,
    meta: recipe.ownerUsername,
  };
}

export type { ListBooksParams, ListGamesParams, ListRecipesParams, ListProjectsParams };
