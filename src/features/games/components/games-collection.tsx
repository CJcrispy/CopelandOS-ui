"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { GameDialog } from "@/features/games/components/game-dialog";
import { GameShelf } from "@/features/games/components/game-shelf";
import { useGames } from "@/shared/api/hooks/use-games";
import {
  GAME_GENRE_OPTIONS,
  GAME_STATUS_OPTIONS,
  PLATFORM_OPTIONS,
} from "@/shared/api/enums";
import type { ListGamesParams } from "@/shared/api/types";
import { ApiCollectionView } from "@/shared/components/api-collection-view";
import { EnumOptions, selectClassName } from "@/shared/components/form-field";
import { PageContainer } from "@/shared/components/page-container";
import { ViewToggle, type CollectionViewMode } from "@/shared/components/view-toggle";
import { gameToCollectionItem } from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

const FILTERS = [
  {
    key: "platform",
    label: "Platform",
    all: "All platforms",
    options: PLATFORM_OPTIONS,
  },
  {
    key: "gameStatus",
    label: "Status",
    all: "Any status",
    options: GAME_STATUS_OPTIONS,
  },
  { key: "genre", label: "Genre", all: "All genres", options: GAME_GENRE_OPTIONS },
] as const;

// 24 fills whole shelves at 3, 4 and 6 across.
const PAGE_SIZES = { shelf: 24, cards: 9 };

export function GamesCollection() {
  const router = useRouter();
  const [createOpen, setCreateOpen] = useState(false);
  const [view, setView] = useState<CollectionViewMode>("shelf");
  const [params, setParams] = useState<ListGamesParams>({
    page: 0,
    size: PAGE_SIZES.shelf,
    sort: ["createdAt,desc"],
  });

  const { data, isLoading, error } = useGames(params);

  const games = useMemo(() => data?.content ?? [], [data?.content]);
  const items = useMemo(() => games.map(gameToCollectionItem), [games]);

  /** Any change to what is listed starts again from the first page. */
  const changeParams = (next: ListGamesParams) =>
    setParams((current) => ({ ...current, page: 0, ...next }));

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
        onSearchChange={(title) => changeParams({ title })}
        searchPlaceholder="Search by title..."
        filterControls={
          <div className="flex shrink-0 flex-wrap gap-2">
            {FILTERS.map(({ key, label, all, options }) => (
              <select
                key={key}
                aria-label={label}
                className={cn(selectClassName, "w-auto")}
                value={params[key] ?? ""}
                onChange={(event) =>
                  changeParams({ [key]: event.target.value || undefined })
                }
              >
                <option value="">{all}</option>
                <EnumOptions values={options} />
              </select>
            ))}
          </div>
        }
        pageIndex={params.page ?? 0}
        onPageChange={(page) => changeParams({ page })}
        getHref={ROUTES.collections.game}
        emptyIconName="Gamepad2"
        emptyTitle="No games found"
        emptyDescription="Try adjusting your search or filters."
        aspect="landscape"
        onCreateClick={() => setCreateOpen(true)}
        actions={
          <ViewToggle
            value={view}
            onChange={(next) => {
              setView(next);
              changeParams({ size: PAGE_SIZES[next] });
            }}
          />
        }
      >
        {view === "shelf" ? <GameShelf games={games} /> : undefined}
      </ApiCollectionView>

      {createOpen ? (
        <GameDialog
          onClose={() => setCreateOpen(false)}
          onSaved={(game) => router.push(ROUTES.collections.game(game.id))}
        />
      ) : null}
    </PageContainer>
  );
}
