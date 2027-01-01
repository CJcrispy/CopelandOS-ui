"use client";

import Link from "next/link";
import { BookOpen, ChefHat, Gamepad2, SprayCan } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useBooks } from "@/shared/api/hooks/use-books";
import { useColognes } from "@/shared/api/hooks/use-colognes";
import { useGames } from "@/shared/api/hooks/use-games";
import { useRecipes } from "@/shared/api/hooks/use-recipes";
import { getApiErrorMessage } from "@/shared/api/errors";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { PageHeader } from "@/shared/components/page-header";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";

const COLLECTIONS = [
  {
    title: "Books",
    description: "Explore the family library — fiction, nonfiction, and everything in between.",
    href: ROUTES.collections.books,
    icon: BookOpen,
  },
  {
    title: "Games",
    description: "From cozy indies to epic RPGs across every platform.",
    href: ROUTES.collections.games,
    icon: Gamepad2,
  },
  {
    title: "Cookbook",
    description: "Recipes passed down, perfected, and shared at the table.",
    href: ROUTES.collections.recipes,
    icon: ChefHat,
  },
  {
    title: "Cologne",
    description: "Every bottle, what it smells like, and how much is left.",
    href: ROUTES.collections.colognes,
    icon: SprayCan,
  },
] as const;

function formatCount(total: number | undefined, singular: string, plural: string) {
  if (total === undefined) return "Loading…";
  if (total === 0) return `No ${plural}`;
  if (total === 1) return `1 ${singular}`;
  return `${total} ${plural}`;
}

export function CollectionsHub() {
  const books = useBooks({ page: 0, size: 1, sort: ["createdAt,desc"] });
  const games = useGames({ page: 0, size: 1, sort: ["createdAt,desc"] });
  const recipes = useRecipes({ page: 0, size: 1, sort: ["createdAt,desc"] });

  const colognes = useColognes();

  const counts = [
    formatCount(books.data?.page.totalElements, "title", "titles"),
    formatCount(games.data?.page.totalElements, "title", "titles"),
    formatCount(recipes.data?.page.totalElements, "recipe", "recipes"),
    formatCount(colognes.data?.length, "bottle", "bottles"),
  ];

  const isLoading = books.isLoading || games.isLoading || recipes.isLoading || colognes.isLoading;
  const error = books.error ?? games.error ?? recipes.error ?? colognes.error;

  return (
    <PageContainer className="py-8 md:py-12">
      <FadeIn>
        <PageHeader
          title="Collections"
          description="Browse the family's shared books, games, recipes, and colognes. No account required."
        />
      </FadeIn>

      {error ? (
        <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {getApiErrorMessage(error, "Unable to load collection counts.")}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {COLLECTIONS.map((collection, index) => (
          <FadeIn key={collection.title} delay={index * 0.08}>
            <Link href={collection.href} className="group block h-full">
              <Card className="h-full overflow-hidden border-border/50 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg motion-reduce:transform-none">
                <CardHeader className="space-y-4">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <collection.icon className="size-6" aria-hidden="true" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{collection.title}</CardTitle>
                    <p className="mt-1 text-xs font-medium text-primary">
                      {isLoading ? (
                        <span className="inline-flex items-center gap-2">
                          <LoadingSpinner size="sm" />
                          Loading…
                        </span>
                      ) : (
                        counts[index]
                      )}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-pretty">
                    {collection.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </FadeIn>
        ))}
      </div>
    </PageContainer>
  );
}
