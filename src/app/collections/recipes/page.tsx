import type { Metadata } from "next";

import { RecipesCollection } from "@/features/recipes/components/recipes-collection";

export const metadata: Metadata = {
  title: "Cookbook",
  description: "Browse the family cookbook.",
};

export default function RecipesPage() {
  return <RecipesCollection />;
}
