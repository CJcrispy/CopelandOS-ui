"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardGrid } from "@/shared/components/card-grid";
import { CollectionCard } from "@/shared/components/collection-card";
import { SectionHeader } from "@/shared/components/section-header";
import { useGames } from "@/shared/api/hooks/use-games";
import { getApiErrorMessage } from "@/shared/api/errors";
import { gameToCollectionItem } from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";
import { LoadingSpinner } from "@/shared/components/loading-spinner";

export function RecentlyAddedGames() {
  const { data, isLoading, error } = useGames({ page: 0, size: 3, sort: ["createdAt,desc"] });
  const games = (data?.content ?? []).map(gameToCollectionItem);

  return (
    <Card className="border-border/50 bg-card/50">
      <CardHeader className="pb-4">
        <SectionHeader
          title="Recently Added Games"
          href={ROUTES.collections.games}
          className="mb-0"
        />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <p className="text-sm text-destructive">{getApiErrorMessage(error)}</p>
        ) : games.length === 0 ? (
          <p className="text-sm text-muted-foreground">No games yet.</p>
        ) : (
          <CardGrid columns="3">
            {games.map((game) => (
              <CollectionCard
                key={game.id}
                item={game}
                href={ROUTES.collections.game(game.id)}
                aspect="landscape"
              />
            ))}
          </CardGrid>
        )}
      </CardContent>
    </Card>
  );
}
