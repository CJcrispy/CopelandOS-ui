"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import { useAuth } from "@/features/auth/context/auth-context";
import { SpinnableGameBox } from "@/features/games/components/game-box";
import { GameDialog } from "@/features/games/components/game-dialog";
import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useGame } from "@/shared/api/hooks/use-games";
import { DetailHeader } from "@/shared/components/detail-header";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";
import { shareLines } from "@/shared/lib/share-text";

interface GameDetailViewProps {
  gameId: string;
}

export function GameDetailView({ gameId }: GameDetailViewProps) {
  const { user, hasRole } = useAuth();
  const { data: game, isLoading, error } = useGame(gameId);
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) {
    return (
      <PageContainer className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  if (error || !game) {
    return (
      <PageContainer className="py-12">
        <p className="text-destructive text-sm">
          {getApiErrorMessage(error, "Game not found.")}
        </p>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-8 md:py-12">
      <FadeIn>
        <Link
          href={ROUTES.collections.games}
          className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Games
        </Link>

        <div className="grid gap-10 lg:grid-cols-[420px_1fr]">
          <SpinnableGameBox game={game} className="self-start [--box:18rem]" />

          <div className="space-y-8">
            <DetailHeader
              title={game.title}
              badges={[
                formatEnumLabel(game.platform),
                formatEnumLabel(game.genre),
                formatEnumLabel(game.gameStatus),
                formatEnumLabel(game.visibility),
              ]}
              shareText={shareLines(
                game.title,
                `${formatEnumLabel(game.platform)} · ${formatEnumLabel(game.genre)}`,
                game.releaseDate && `Released ${game.releaseDate}`,
              )}
              onEdit={
                hasRole("OWNER") || user?.id === game.ownerId
                  ? () => setIsEditing(true)
                  : undefined
              }
            />

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="border-border/50 bg-muted/20 rounded-xl border p-4">
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  Release Date
                </dt>
                <dd className="mt-1 font-medium">{game.releaseDate ?? "—"}</dd>
              </div>
              <div className="border-border/50 bg-muted/20 rounded-xl border p-4">
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  Owner
                </dt>
                <dd className="mt-1 font-medium">{game.ownerUsername}</dd>
              </div>
            </dl>
          </div>
        </div>
      </FadeIn>
      {isEditing ? (
        <GameDialog game={game} onClose={() => setIsEditing(false)} />
      ) : null}
    </PageContainer>
  );
}
