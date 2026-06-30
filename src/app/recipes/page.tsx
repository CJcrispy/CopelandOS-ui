import { redirect } from "next/navigation";

import { ROUTES } from "@/shared/constants/routes";

export default function RecipesRedirect() {
  redirect(ROUTES.collections.recipes);
}
