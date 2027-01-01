import Link from "next/link";

import { RecipePhoto } from "@/features/recipes/components/recipe-photo";
import { formatMinutes } from "@/features/recipes/lib";
import { formatEnumLabel } from "@/shared/api/enums";
import type { Recipe } from "@/shared/api/types";
import { FadeIn } from "@/shared/components/motion";
import { ROUTES } from "@/shared/constants/routes";

export function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
      {recipes.map((recipe, index) => {
        const minutes = (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);
        const details = [
          recipe.categories[0] && formatEnumLabel(recipe.categories[0]),
          minutes > 0 && formatMinutes(minutes),
        ].filter(Boolean);

        return (
          <li key={recipe.id}>
            <FadeIn delay={index * 0.04}>
              <Link
                href={ROUTES.collections.recipe(recipe.id)}
                className="group focus-visible:outline-ring block rounded-2xl outline-offset-4 focus-visible:outline-3"
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-md transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <RecipePhoto src={recipe.imageUrl} />
                </span>
                <span className="font-heading group-hover:text-primary mt-4 line-clamp-2 text-lg leading-snug font-semibold wrap-anywhere sm:text-2xl">
                  {recipe.title}
                </span>
                {details.length > 0 ? (
                  <span className="text-muted-foreground mt-1 block text-sm">
                    {details.join(" · ")}
                  </span>
                ) : null}
              </Link>
            </FadeIn>
          </li>
        );
      })}
    </ul>
  );
}
