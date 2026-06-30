"use client";

import Link from "next/link";
import { ArrowRight, ChefHat } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRecipes } from "@/shared/api/hooks/use-recipes";
import { getApiErrorMessage } from "@/shared/api/errors";
import { ROUTES } from "@/shared/constants/routes";
import { LoadingSpinner } from "@/shared/components/loading-spinner";

export function FavoriteRecipes() {
  const { data, isLoading, error } = useRecipes({ page: 0, size: 3, sort: ["createdAt,desc"] });
  const recipes = data?.content ?? [];

  return (
    <Card className="border-border/50 bg-card/50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center gap-2">
          <ChefHat className="size-4 text-muted-foreground" aria-hidden="true" />
          <CardTitle className="text-base font-medium">Recent Recipes</CardTitle>
        </div>
        <Button variant="ghost" size="sm" render={<Link href={ROUTES.collections.recipes} />}>
          Cookbook
          <ArrowRight className="size-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading ? (
          <div className="flex justify-center py-6">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <p className="text-sm text-destructive">{getApiErrorMessage(error)}</p>
        ) : recipes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recipes yet.</p>
        ) : (
          recipes.map((recipe) => (
            <Link
              key={recipe.id}
              href={ROUTES.collections.recipe(recipe.id)}
              className="flex items-center justify-between gap-4 rounded-xl border border-border/50 px-3 py-2.5 transition-colors hover:border-primary/30 hover:bg-muted/30"
            >
              <div>
                <p className="text-sm font-medium">{recipe.title}</p>
                <p className="text-xs text-muted-foreground">{recipe.ownerUsername}</p>
              </div>
            </Link>
          ))
        )}
      </CardContent>
    </Card>
  );
}
