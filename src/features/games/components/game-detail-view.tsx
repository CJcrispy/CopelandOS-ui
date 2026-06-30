"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useGame } from "@/shared/api/hooks/use-games";
import { DetailHeader } from "@/shared/components/detail-header";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";

interface GameDetailViewProps {
  gameId: string;
}

export function GameDetailView({ gameId }: GameDetailViewProps) {
  const { data: game, isLoading, error } = useGame(gameId);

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
        <p className="text-sm text-destructive">{getApiErrorMessage(error, "Game not found.")}</p>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-8 md:py-12">
      <FadeIn>
        <Link
          href={ROUTES.collections.games}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Games
        </Link>

        <div className="grid gap-10 lg:grid-cols-[420px_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/50 bg-muted shadow-lg">
            {game.coverImage ? (
              <Image
                src={game.coverImage}
                alt={game.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 420px"
                priority
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
                {game.title}
              </div>
            )}
          </div>

          <div className="space-y-8">
            <DetailHeader
              title={game.title}
              badges={[
                formatEnumLabel(game.platform),
                formatEnumLabel(game.genre),
                formatEnumLabel(game.gameStatus),
              ]}
            />

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Release Date
                </dt>
                <dd className="mt-1 font-medium">{game.releaseDate ?? "—"}</dd>
              </div>
              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Owner
                </dt>
                <dd className="mt-1 font-medium">{game.ownerUsername}</dd>
              </div>
            </dl>
          </div>
        </div>
      </FadeIn>
    </PageContainer>
  );
}
