"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ExternalLink, Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/auth-context";
import { RecipeDialog } from "@/features/recipes/components/recipe-dialog";
import { RecipePhoto } from "@/features/recipes/components/recipe-photo";
import { formatMinutes, ingredientAmount } from "@/features/recipes/lib";
import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useRecipe } from "@/shared/api/hooks/use-recipes";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { ShareButton } from "@/shared/components/share-button";
import { ROUTES } from "@/shared/constants/routes";
import { shareLines, shareSection } from "@/shared/lib/share-text";

interface RecipeDetailViewProps {
  recipeId: string;
}

export function RecipeDetailView({ recipeId }: RecipeDetailViewProps) {
  const { user, hasRole } = useAuth();
  const { data: recipe, isLoading, error } = useRecipe(recipeId);
  const [isEditing, setIsEditing] = useState(false);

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
        <p className="text-destructive text-sm">
          {getApiErrorMessage(error, "Recipe not found.")}
        </p>
      </PageContainer>
    );
  }

  const facts = [
    recipe.prepTimeMinutes && ["Prep", formatMinutes(recipe.prepTimeMinutes)],
    recipe.cookTimeMinutes && ["Cook", formatMinutes(recipe.cookTimeMinutes)],
    recipe.servings && ["Serves", recipe.servings],
  ].filter((fact) => !!fact);

  return (
    <PageContainer className="py-8 md:py-12">
      <FadeIn>
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href={ROUTES.collections.recipes}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Cookbook
          </Link>
          <div className="flex gap-2">
            <ShareButton
              content={{
                title: recipe.title,
                text: shareLines(
                  recipe.title,
                  recipe.description,
                  facts.map(([label, value]) => `${label}: ${value}`).join(" · "),
                  shareSection(
                    "Ingredients",
                    recipe.ingredients.map((ingredient) =>
                      ["-", ingredientAmount(ingredient), ingredient.ingredientName]
                        .filter(Boolean)
                        .join(" "),
                    ),
                  ),
                  shareSection(
                    "Method",
                    recipe.steps.map((step) => `${step.stepNumber}. ${step.instruction}`),
                  ),
                  recipe.sourceUrl && `\nFrom ${recipe.sourceUrl}`,
                ),
              }}
            />
            {hasRole("OWNER") || user?.id === recipe.ownerId ? (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Pencil />
                Edit
              </Button>
            ) : null}
          </div>
        </div>

        {/* A printed page keeps its paper color in dark mode. */}
        <article className="overflow-clip rounded-3xl bg-[#fdf8ec] text-[#3b2a24] shadow-xl">
          <header className={recipe.imageUrl ? "grid lg:grid-cols-2" : undefined}>
            {recipe.imageUrl ? (
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-120">
                <RecipePhoto src={recipe.imageUrl} />
              </div>
            ) : null}
            <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
              {recipe.categories.length > 0 ? (
                <p className="text-sm font-semibold text-[#a8481f]">
                  {recipe.categories.map(formatEnumLabel).join(" · ")}
                </p>
              ) : null}
              <h1 className="text-3xl leading-[1.05] font-semibold text-balance wrap-anywhere sm:text-5xl">
                {recipe.title}
              </h1>
              {recipe.description ? (
                <p className="max-w-prose text-lg text-pretty wrap-anywhere whitespace-pre-line">
                  {recipe.description}
                </p>
              ) : null}
              {facts.length > 0 ? (
                <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t border-[#3b2a24]/20 pt-5">
                  {facts.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-sm text-[#3b2a24]/75">{label}</dt>
                      <dd className="font-heading text-xl font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {recipe.sourceUrl ? (
                <a
                  href={recipe.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#a8481f] underline underline-offset-4"
                >
                  {recipe.sourceUrl.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                  <ExternalLink className="size-3.5" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </header>

          <div className="grid gap-12 border-t border-[#3b2a24]/20 p-6 sm:p-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
            <section
              aria-labelledby="ingredients"
              className="self-start lg:sticky lg:top-24"
            >
              <h2 id="ingredients" className="mb-4 text-2xl font-semibold">
                Ingredients
              </h2>
              {recipe.ingredients.length > 0 ? (
                <ul className="divide-y divide-[#3b2a24]/15">
                  {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient.id} className="py-2.5 wrap-anywhere">
                      <strong className="font-semibold">
                        {ingredientAmount(ingredient)}
                      </strong>{" "}
                      {ingredient.ingredientName}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#3b2a24]/75">No ingredients written down yet.</p>
              )}
            </section>

            <section aria-labelledby="method">
              <h2 id="method" className="mb-4 text-2xl font-semibold">
                Method
              </h2>
              {recipe.steps.length > 0 ? (
                <ol className="space-y-6">
                  {recipe.steps.map((step) => (
                    <li key={step.id} className="flex gap-5">
                      <span
                        aria-hidden
                        className="font-heading w-8 shrink-0 text-3xl leading-none font-semibold text-[#a8481f]"
                      >
                        {step.stepNumber}
                      </span>
                      <p className="max-w-prose text-lg leading-relaxed wrap-anywhere whitespace-pre-line">
                        {step.instruction}
                      </p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-[#3b2a24]/75">No steps written down yet.</p>
              )}
            </section>
          </div>
        </article>
      </FadeIn>
      {isEditing ? (
        <RecipeDialog recipe={recipe} onClose={() => setIsEditing(false)} />
      ) : null}
    </PageContainer>
  );
}
