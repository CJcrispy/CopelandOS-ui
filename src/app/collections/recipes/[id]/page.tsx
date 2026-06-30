import type { Metadata } from "next";

import { RecipeDetailView } from "@/features/recipes/components/recipe-detail-view";

export const metadata: Metadata = {
  title: "Recipe Details",
};

interface RecipeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function RecipeDetailPage({ params }: RecipeDetailPageProps) {
  const { id } = await params;
  return <RecipeDetailView recipeId={id} />;
}
