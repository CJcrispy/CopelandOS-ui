"use client";

import Link from "next/link";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GameBox, SpinnableGameBox } from "@/features/games/components/game-box";
import { formatEnumLabel } from "@/shared/api/enums";
import type { Game } from "@/shared/api/types";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

export function GameShelf({ games }: { games: Game[] }) {
  const [picked, setPicked] = useState<Game | null>(null);

  return (
    <>
      <ul
        aria-label="Game shelf"
        className="grid grid-cols-3 gap-y-5 overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_50%_0%,#2d343e,#12151a_70%)] pt-8 pb-6 text-white [--box:7rem] sm:[--box:9.5rem] md:grid-cols-4 lg:grid-cols-6"
      >
        {games.map((game) => (
          <li key={game.id} className="group/item">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setPicked(game)}
              className="group flex w-full cursor-pointer flex-col -outline-offset-4 focus-visible:outline-3 focus-visible:outline-white"
            >
              <span className="flex justify-center pt-2 perspective-[900px]">
                <GameBox
                  game={game}
                  className="rotate-y-[20deg] transition-[transform,translate] duration-300 group-hover:-translate-y-1.5 group-hover:rotate-y-[38deg]"
                />
              </span>
              {/* The last shelf runs on to the edge, even when it is not full. */}
              <span className="h-2 w-full border-t border-white/40 bg-gradient-to-b from-white/25 to-white/5 shadow-[0_10px_14px_-4px_rgb(0_0_0/0.7)] group-last/item:w-screen" />
              <span className="block w-full px-2 pt-3 text-left sm:px-4">
                <span className="block text-xs text-white/70">
                  {formatEnumLabel(game.platform)}
                </span>
                <span className="line-clamp-2 text-sm leading-snug font-semibold wrap-anywhere">
                  {game.title}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {picked ? (
        <Dialog open onOpenChange={(open) => !open && setPicked(null)}>
          <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md">
            <DialogHeader className="pr-8">
              <DialogTitle className="text-xl leading-tight font-semibold wrap-anywhere">
                {picked.title}
              </DialogTitle>
              <DialogDescription>
                {[
                  formatEnumLabel(picked.platform),
                  picked.releaseDate?.slice(0, 4),
                  formatEnumLabel(picked.gameStatus),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </DialogDescription>
            </DialogHeader>
            <SpinnableGameBox game={picked} className="[--box:17rem]" />
            <p className="text-muted-foreground text-center">
              Drag the box or use the arrow keys to turn it.
            </p>
            <Link
              href={ROUTES.collections.game(picked.id)}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Open game
            </Link>
          </DialogContent>
        </Dialog>
      ) : null}
    </>
  );
}
