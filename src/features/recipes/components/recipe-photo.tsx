import { ChefHat } from "lucide-react";

import { CoverImage } from "@/shared/components/cover-image";

/** Fills its parent, which needs a position. */
export function RecipePhoto({ src }: { src?: string | null }) {
  return (
    <CoverImage src={src}>
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center bg-[#f3e6cf] text-[#a8481f]"
      >
        <ChefHat strokeWidth={1} className="size-1/3 opacity-70" />
      </span>
    </CoverImage>
  );
}
