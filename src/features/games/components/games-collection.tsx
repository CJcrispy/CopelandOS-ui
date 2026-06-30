"use client";

import { useMemo, useState } from "react";

import { CreateGameDialog } from "@/features/games/components/create-game-dialog";
import { useGames } from "@/shared/api/hooks/use-games";
import { GAME_GENRE_OPTIONS, enumToFilterOptions } from "@/shared/api/enums";
import type { GameGenre, ListGamesParams } from "@/shared/api/types";
import { ApiCollectionView } from "@/shared/components/api-collection-view";
import { PageContainer } from "@/shared/components/page-container";
import { gameToCollectionItem } from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";

const GENRE_FILTERS = enumToFilterOptions(GAME_GENRE_OPTIONS);

export function GamesCollection() {
  const [createOpen, setCreateOpen] = useState(false);
  const [params, setParams] = useState<ListGamesParams>({
    page: 0,
    size: 9,
    sort: ["createdAt,desc"],
  });

  const { data, isLoading, error } = useGames(params);

  const items = useMemo(
    () => (data?.content ?? []).map(gameToCollectionItem),
    [data?.content],
  );

  return (
    <PageContainer className="py-8 md:py-12">
      <ApiCollectionView
        title="Games"
        description="Family favorites, backlogs, and completed adventures."
        items={items}
        page={data?.page}
        isLoading={isLoading}
        error={error}
        search={params.title ?? ""}
        onSearchChange={(title) => setParams((current) => ({ ...current, page: 0, title }))}
        searchPlaceholder="Search by title..."
        filters={GENRE_FILTERS}
        filterValue={params.genre ?? ""}
        onFilterChange={(genre) =>
          setParams((current) => ({
            ...current,
            page: 0,
            genre: (genre || undefined) as GameGenre | undefined,
          }))
        }
        pageIndex={params.page ?? 0}
        onPageChange={(page) => setParams((current) => ({ ...current, page }))}
        getHref={ROUTES.collections.game}
        emptyIconName="Gamepad2"
        emptyTitle="No games found"
        emptyDescription="Try adjusting your search or filters."
        aspect="landscape"
        onCreateClick={() => setCreateOpen(true)}
      />

      <CreateGameDialog open={createOpen} onOpenChange={setCreateOpen} />
    </PageContainer>
  );
}
