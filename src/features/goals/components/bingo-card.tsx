import { Plus, Star } from "lucide-react";

import { finishedLines, FREE_SQUARE } from "@/features/goals/lib";
import type { Goal } from "@/shared/api/types";
import { cn } from "@/lib/utils";

interface BingoCardProps {
  card: (Goal | undefined)[];
  onToggle: (goal: Goal) => void;
  onEmptyClick: () => void;
}

const SQUARE =
  "flex aspect-square items-center justify-center overflow-hidden rounded-lg border p-1 text-center text-[0.625rem] leading-tight font-medium sm:rounded-2xl sm:p-2 sm:text-sm";
const DONE = "border-primary bg-primary text-primary-foreground";

export function BingoCard({ card, onToggle, onEmptyClick }: BingoCardProps) {
  const winning = new Set(finishedLines(card).flat());

  return (
    <div className="grid grid-cols-5 gap-1 sm:gap-2">
      {card.map((goal, square) => {
        const highlight =
          winning.has(square) &&
          "ring-primary ring-offset-background ring-2 ring-offset-2";

        if (square === FREE_SQUARE) {
          return (
            <div key={square} className={cn(SQUARE, DONE, "flex-col gap-1", highlight)}>
              <Star className="size-4 fill-current sm:size-6" aria-hidden />
              Free
            </div>
          );
        }
        if (!goal) {
          return (
            // A shortcut for taps only: keyboards and screen readers have the form itself.
            <button
              key={square}
              type="button"
              tabIndex={-1}
              aria-hidden
              onClick={onEmptyClick}
              className={cn(
                SQUARE,
                "border-border text-muted-foreground border-dashed",
              )}
            >
              <Plus className="size-4" />
            </button>
          );
        }
        return (
          <button
            key={square}
            type="button"
            title={goal.title}
            aria-label={goal.title}
            aria-pressed={goal.done}
            onClick={() => onToggle(goal)}
            className={cn(
              SQUARE,
              "focus-visible:outline-ring transition-colors focus-visible:outline-3 focus-visible:outline-offset-2",
              goal.done ? DONE : "border-border bg-card hover:bg-accent",
              highlight,
            )}
          >
            <span className="line-clamp-4 wrap-anywhere">{goal.title}</span>
          </button>
        );
      })}
    </div>
  );
}
