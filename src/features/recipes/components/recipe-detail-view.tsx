"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatEnumLabel, RECIPE_CATEGORY_OPTIONS } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  useRecipe,
  useRecipeCategories,
  useRecipeIngredients,
  useRecipeSteps,
} from "@/shared/api/hooks/use-recipes";
import { DetailHeader } from "@/shared/components/detail-header";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";
import type { RecipeCategory } from "@/shared/api/types";

interface RecipeDetailViewProps {
  recipeId: string;
}

const selectClassName =
  "flex h-10 w-full rounded-md border border-border/60 bg-background/60 px-3 text-sm outline-none focus-visible:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent/20";

export function RecipeDetailView({ recipeId }: RecipeDetailViewProps) {
  const { data: recipe, isLoading, error } = useRecipe(recipeId);
  const ingredients = useRecipeIngredients(recipeId);
  const steps = useRecipeSteps(recipeId);
  const categories = useRecipeCategories(recipeId);

  const [ingredientName, setIngredientName] = useState("");
  const [ingredientQuantity, setIngredientQuantity] = useState("");
  const [ingredientUnit, setIngredientUnit] = useState("");
  const [stepInstruction, setStepInstruction] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory>("DINNER");
  const [formError, setFormError] = useState<string | null>(null);

  if (isLoading) {
    return (
      <PageContainer className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  if (error || !recipe) {
    return (
      <PageContainer className="py-12">
        <p className="text-sm text-destructive">
          {getApiErrorMessage(error, "Recipe not found.")}
        </p>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-8 md:py-12">
      <FadeIn>
        <Link
          href={ROUTES.collections.recipes}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Cookbook
        </Link>

        <div className="space-y-10">
          <DetailHeader
            title={recipe.title}
            subtitle={recipe.description ?? undefined}
            badges={recipe.categories.map((category) => formatEnumLabel(category))}
          />

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {recipe.prepTimeMinutes != null ? <span>Prep {recipe.prepTimeMinutes} min</span> : null}
            {recipe.cookTimeMinutes != null ? <span>Cook {recipe.cookTimeMinutes} min</span> : null}
            {recipe.servings != null ? <span>Serves {recipe.servings}</span> : null}
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <section className="space-y-4 rounded-2xl border border-border/50 bg-card/50 p-5">
              <h2 className="text-lg font-semibold">Ingredients</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient) => (
                  <li
                    key={ingredient.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border/40 bg-muted/20 px-3 py-2 text-sm"
                  >
                    <span>
                      {ingredient.quantity}
                      {ingredient.unit ? ` ${ingredient.unit}` : ""} {ingredient.ingredientName}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => ingredients.remove.mutate(ingredient.id)}
                    >
                      Remove
                    </Button>
                  </li>
                ))}
              </ul>
              <form
                className="space-y-3 border-t border-border/40 pt-4"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setFormError(null);
                  try {
                    await ingredients.add.mutateAsync({
                      ingredientName,
                      quantity: ingredientQuantity,
                      unit: ingredientUnit || undefined,
                    });
                    setIngredientName("");
                    setIngredientQuantity("");
                    setIngredientUnit("");
                  } catch (submitError) {
                    setFormError(getApiErrorMessage(submitError));
                  }
                }}
              >
                <div className="grid gap-3 sm:grid-cols-3">
                  <Input
                    placeholder="Name"
                    value={ingredientName}
                    onChange={(event) => setIngredientName(event.target.value)}
                    required
                  />
                  <Input
                    placeholder="Quantity"
                    value={ingredientQuantity}
                    onChange={(event) => setIngredientQuantity(event.target.value)}
                    required
                  />
                  <Input
                    placeholder="Unit"
                    value={ingredientUnit}
                    onChange={(event) => setIngredientUnit(event.target.value)}
                  />
                </div>
                <Button type="submit" size="sm" disabled={ingredients.add.isPending}>
                  Add ingredient
                </Button>
              </form>
            </section>

            <section className="space-y-4 rounded-2xl border border-border/50 bg-card/50 p-5">
              <h2 className="text-lg font-semibold">Steps</h2>
              <ol className="space-y-3">
                {recipe.steps.map((step) => (
                  <li
                    key={step.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-border/40 bg-muted/20 p-3 text-sm"
                  >
                    <div className="flex gap-3">
                      <span className="font-semibold text-primary">{step.stepNumber}.</span>
                      <span className="text-muted-foreground">{step.instruction}</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => steps.remove.mutate(step.id)}
                    >
                      Remove
                    </Button>
                  </li>
                ))}
              </ol>
              <form
                className="space-y-3 border-t border-border/40 pt-4"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setFormError(null);
                  try {
                    await steps.add.mutateAsync({ instruction: stepInstruction });
                    setStepInstruction("");
                  } catch (submitError) {
                    setFormError(getApiErrorMessage(submitError));
                  }
                }}
              >
                <textarea
                  className={`${selectClassName} min-h-[88px] resize-none py-2`}
                  placeholder="Instruction"
                  value={stepInstruction}
                  onChange={(event) => setStepInstruction(event.target.value)}
                  required
                />
                <Button type="submit" size="sm" disabled={steps.add.isPending}>
                  Add step
                </Button>
              </form>
            </section>
          </div>

          <section className="space-y-4 rounded-2xl border border-border/50 bg-card/50 p-5">
            <h2 className="text-lg font-semibold">Categories</h2>
            <div className="flex flex-wrap gap-2">
              {recipe.categories.map((category) => (
                <Button
                  key={category}
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => categories.remove.mutate(category)}
                >
                  {formatEnumLabel(category)} ×
                </Button>
              ))}
            </div>
            <form
              className="flex flex-col gap-3 sm:flex-row sm:items-end"
              onSubmit={async (event) => {
                event.preventDefault();
                setFormError(null);
                try {
                  await categories.add.mutateAsync({ category: selectedCategory });
                } catch (submitError) {
                  setFormError(getApiErrorMessage(submitError));
                }
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="recipe-category">Category</Label>
                <select
                  id="recipe-category"
                  className={selectClassName}
                  value={selectedCategory}
                  onChange={(event) =>
                    setSelectedCategory(event.target.value as RecipeCategory)
                  }
                >
                  {RECIPE_CATEGORY_OPTIONS.map((category) => (
                    <option key={category} value={category}>
                      {formatEnumLabel(category)}
                    </option>
                  ))}
                </select>
              </div>
              <Button type="submit" size="sm" disabled={categories.add.isPending}>
                Add category
              </Button>
            </form>
          </section>

          {formError ? <p className="text-sm text-destructive">{formError}</p> : null}
        </div>
      </FadeIn>
    </PageContainer>
  );
}
