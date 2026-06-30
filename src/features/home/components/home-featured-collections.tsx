"use client";

import { FeaturedCollection } from "@/shared/components/featured-collection";
import { useBooks } from "@/shared/api/hooks/use-books";
import { useGames } from "@/shared/api/hooks/use-games";
import { useRecipes } from "@/shared/api/hooks/use-recipes";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  bookToCollectionItem,
  gameToCollectionItem,
  recipeToCollectionItem,
} from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";
import { LoadingSpinner } from "@/shared/components/loading-spinner";

export function HomeFeaturedCollections() {
  const booksQuery = useBooks({ page: 0, size: 3, sort: ["createdAt,desc"] });
  const gamesQuery = useGames({ page: 0, size: 3, sort: ["createdAt,desc"] });
  const recipesQuery = useRecipes({ page: 0, size: 3, sort: ["createdAt,desc"] });

  const books = (booksQuery.data?.content ?? []).map(bookToCollectionItem);
  const games = (gamesQuery.data?.content ?? []).map(gameToCollectionItem);
  const recipes = (recipesQuery.data?.content ?? []).map(recipeToCollectionItem);

  const isLoading = booksQuery.isLoading || gamesQuery.isLoading || recipesQuery.isLoading;
  const error = booksQuery.error ?? gamesQuery.error ?? recipesQuery.error;

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
        {getApiErrorMessage(error, "Unable to load featured collections.")}
      </div>
    );
  }

  return (
    <>
      <FeaturedCollection
        id="recent-books"
        title="Recently Added"
        description="Fresh additions to the family library."
        items={books}
        collectionType="books"
        href={ROUTES.collections.books}
        emptyMessage="No books have been added yet."
      />

      <FeaturedCollection
        id="recent-games"
        title="Recently Added Games"
        description="The latest picks from the game shelf."
        items={games}
        collectionType="games"
        href={ROUTES.collections.games}
        aspect="landscape"
        emptyMessage="No games have been added yet."
      />

      <FeaturedCollection
        id="featured-recipes"
        title="Featured Recipes"
        description="Beloved dishes from the family cookbook."
        items={recipes}
        collectionType="recipes"
        href={ROUTES.collections.recipes}
        aspect="landscape"
        className="pb-8"
        emptyMessage="No recipes have been added yet."
      />
    </>
  );
}
