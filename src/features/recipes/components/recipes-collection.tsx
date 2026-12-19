"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { RecipeDialog } from "@/features/recipes/components/recipe-dialog";
import { RecipeGrid } from "@/features/recipes/components/recipe-grid";
import { useRecipes } from "@/shared/api/hooks/use-recipes";
import { RECIPE_CATEGORY_OPTIONS, enumToFilterOptions } from "@/shared/api/enums";
import type { ListRecipesParams, RecipeCategory } from "@/shared/api/types";
import { ApiCollectionView } from "@/shared/components/api-collection-view";
import { PageContainer } from "@/shared/components/page-container";
import { recipeToCollectionItem } from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";

const CATEGORY_FILTERS = enumToFilterOptions(RECIPE_CATEGORY_OPTIONS);

export function RecipesCollection() {
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  const [params, setParams] = useState<ListRecipesParams>({
    page: 0,
    size: 9,
    sort: ["createdAt,desc"],
  });

  const { data, isLoading, error } = useRecipes(params);

  const items = useMemo(
    () => (data?.content ?? []).map(recipeToCollectionItem),
    [data?.content],
  );

  return (
    <PageContainer className="py-8 md:py-12">
      <ApiCollectionView
        title="Cookbook"
        description="Family recipes, weeknight staples, and holiday favorites."
        items={items}
        page={data?.page}
        isLoading={isLoading}
        error={error}
        search={params.title ?? ""}
        onSearchChange={(title) =>
          setParams((current) => ({ ...current, page: 0, title }))
        }
        searchPlaceholder="Search by title..."
        filters={CATEGORY_FILTERS}
        filterValue={params.category ?? ""}
        onFilterChange={(category) =>
          setParams((current) => ({
            ...current,
            page: 0,
            category: (category || undefined) as RecipeCategory | undefined,
          }))
        }
        pageIndex={params.page ?? 0}
        onPageChange={(page) => setParams((current) => ({ ...current, page }))}
        getHref={ROUTES.collections.recipe}
        emptyIconName="ChefHat"
        emptyTitle="No recipes found"
        emptyDescription="Try adjusting your search or filters."
        onCreateClick={() => setIsAdding(true)}
      >
        <RecipeGrid recipes={data?.content ?? []} />
      </ApiCollectionView>

      {isAdding ? (
        <RecipeDialog
          onClose={() => setIsAdding(false)}
          onSaved={(recipe) => router.push(ROUTES.collections.recipe(recipe.id))}
        />
      ) : null}
    </PageContainer>
  );
}
