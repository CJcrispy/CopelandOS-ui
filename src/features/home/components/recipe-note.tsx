import { cn } from "@/lib/utils";

interface RecipeNoteProps {
  title: string;
  className?: string;
}

/** A handwritten-style recipe card. Fills its parent. */
export function RecipeNote({ title, className }: RecipeNoteProps) {
  return (
    <span
      className={cn(
        "absolute inset-0 flex flex-col bg-[#fdf8ec] bg-[repeating-linear-gradient(transparent_0_1.35rem,#c9d8de_1.35rem_calc(1.35rem+1px))] px-3 pt-12 text-left text-[#3b2a24]",
        className,
      )}
    >
      <span className="font-heading line-clamp-4 border-b-2 border-[#c8553d] pb-1 text-lg leading-[1.35rem] font-semibold wrap-anywhere italic">
        {title}
      </span>
    </span>
  );
}
