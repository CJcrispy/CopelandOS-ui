"use client";

import Image from "next/image";
import Link from "next/link";

import { Tile } from "@/features/dashboard/components/tile";
import { formatEnumLabel } from "@/shared/api/enums";
import { useBooks } from "@/shared/api/hooks/use-books";
import { useColognes } from "@/shared/api/hooks/use-colognes";
import { useGames } from "@/shared/api/hooks/use-games";
import { useRecipes } from "@/shared/api/hooks/use-recipes";
import type { Project, ReadingStatus } from "@/shared/api/types";
import { ROUTES } from "@/shared/constants/routes";

// Totals come from page metadata, so each count asks for a single row.
const ONE = { page: 0, size: 1 };
const LATEST = ["createdAt,desc"];

function useBookCount(readingStatus: ReadingStatus) {
  return useBooks({ ...ONE, readingStatus });
}

function useReadingCounts() {
  const want = useBookCount("WANT_TO_READ");
  const reading = useBookCount("READING");
  const finished = useBookCount("COMPLETED");
  const paused = useBookCount("PAUSED");
  const abandoned = useBookCount("ABANDONED");
  const queries = [want, reading, finished, paused, abandoned];
  const count = (query: typeof want) => query.data?.page.totalElements ?? 0;

  return {
    isLoading: queries.some((query) => query.isLoading),
    error: queries.find((query) => query.error)?.error,
    finished: count(finished),
    total: queries.reduce((sum, query) => sum + count(query), 0),
    bars: [
      { label: "Want", value: count(want) },
      { label: "Reading", value: count(reading) },
      { label: "Read", value: count(finished) },
      { label: "Paused", value: count(paused) },
      { label: "Dropped", value: count(abandoned) },
    ],
  };
}

export function NumbersTile({
  activeProjects,
  className,
}: {
  activeProjects?: number;
  className?: string;
}) {
  const books = useBooks(ONE);
  const games = useGames(ONE);
  const recipes = useRecipes(ONE);
  const colognes = useColognes();

  const stats = [
    {
      label: "Books",
      value: books.data?.page.totalElements,
      href: ROUTES.collections.books,
    },
    {
      label: "Games",
      value: games.data?.page.totalElements,
      href: ROUTES.collections.games,
    },
    {
      label: "Recipes",
      value: recipes.data?.page.totalElements,
      href: ROUTES.collections.recipes,
    },
    {
      label: "Colognes",
      value: colognes.data?.length,
      href: ROUTES.collections.colognes,
    },
    { label: "Active projects", value: activeProjects, href: ROUTES.projects.root },
  ];

  return (
    <Tile
      label="At home"
      href={ROUTES.collections.root}
      hrefLabel="Open collections"
      className={className}
    >
      <div className="grid flex-1 grid-cols-2 gap-2.5">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-muted hover:bg-accent focus-visible:ring-ring flex min-h-24 flex-col justify-between rounded-2xl p-3.5 outline-none last:col-span-2 focus-visible:ring-2"
          >
            <span className="font-heading text-3xl leading-none font-semibold">
              {stat.value ?? "–"}
            </span>
            <span className="text-muted-foreground text-xs">{stat.label}</span>
          </Link>
        ))}
      </div>
    </Tile>
  );
}

const ARC = 120;
const ARC_GAP = 8;

function Arc({
  start,
  length,
  stroke,
}: {
  start: number;
  length: number;
  stroke: string;
}) {
  return (
    <circle
      cx="50"
      cy="50"
      r="42"
      fill="none"
      pathLength={360}
      strokeWidth="13"
      strokeDasharray={`${length} ${360 - length}`}
      strokeDashoffset={-start}
      style={{ stroke }}
    />
  );
}

/** Three equal arcs, one per area, each filled by how much of it is finished. */
export function FinishedWheelTile({
  projects,
  projectsLoading,
  projectsError,
  className,
}: {
  projects: Project[];
  projectsLoading: boolean;
  projectsError: unknown;
  className?: string;
}) {
  const reading = useReadingCounts();
  const games = useGames(ONE);
  const beaten = useGames({ ...ONE, gameStatus: "COMPLETED" });
  const perfected = useGames({ ...ONE, gameStatus: "ONE_HUNDRED_PERCENT" });
  const gameQueries = [games, beaten, perfected];

  const areas = [
    {
      label: "Books read",
      done: reading.finished,
      total: reading.total,
      color: "var(--chart-1)",
    },
    {
      label: "Games finished",
      done:
        (beaten.data?.page.totalElements ?? 0) +
        (perfected.data?.page.totalElements ?? 0),
      total: games.data?.page.totalElements ?? 0,
      color: "var(--chart-2)",
    },
    {
      label: "Projects done",
      done: projects.filter((project) => project.status === "COMPLETED").length,
      total: projects.length,
      color: "var(--chart-3)",
    },
  ];
  const done = areas.reduce((sum, area) => sum + area.done, 0);
  const total = areas.reduce((sum, area) => sum + area.total, 0);
  const span = ARC - ARC_GAP;

  return (
    <Tile
      label="Finished so far"
      isLoading={
        reading.isLoading ||
        projectsLoading ||
        gameQueries.some((query) => query.isLoading)
      }
      error={
        reading.error ??
        projectsError ??
        gameQueries.find((query) => query.error)?.error
      }
      emptyText={total === 0 && "Add a book, game or project to start the wheel."}
      className={className}
    >
      <div className="relative mx-auto mb-5 w-full max-w-44">
        <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
          {areas.map((area, index) => {
            const start = index * ARC + ARC_GAP / 2;
            return (
              <g key={area.label}>
                <Arc start={start} length={span} stroke="var(--muted)" />
                {area.done > 0 ? (
                  <Arc
                    start={start}
                    length={(area.done / area.total) * span}
                    stroke={area.color}
                  />
                ) : null}
              </g>
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-heading text-4xl leading-none font-semibold">
            {done}
          </span>
          <span className="text-muted-foreground mt-1 text-xs">of {total}</span>
        </div>
      </div>
      <ul className="mt-auto space-y-1.5 text-sm">
        {areas.map((area) => (
          <li key={area.label} className="flex items-center gap-2">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ background: area.color }}
              aria-hidden="true"
            />
            <span className="flex-1">{area.label}</span>
            <span className="text-muted-foreground tabular-nums">
              {area.done} of {area.total}
            </span>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

export function BookshelfTile({ className }: { className?: string }) {
  const { bars, total, isLoading, error } = useReadingCounts();
  const max = Math.max(1, ...bars.map((bar) => bar.value));

  return (
    <Tile
      label="Bookshelf"
      href={ROUTES.collections.books}
      hrefLabel="Open books"
      isLoading={isLoading}
      error={error}
      emptyText={total === 0 && "No books on the shelf yet."}
      className={className}
    >
      <p className="font-heading mb-4 text-2xl font-semibold">
        {total} {total === 1 ? "book" : "books"}
      </p>
      <ul className="mt-auto flex gap-2">
        {bars.map((bar) => (
          <li key={bar.label} className="min-w-0 flex-1 text-center">
            <div className="flex h-40 flex-col justify-end">
              <span className="mb-1 text-sm font-medium tabular-nums">{bar.value}</span>
              <div
                className="bg-chart-1 mx-auto w-full max-w-10 rounded-t-lg rounded-b-sm"
                style={{ height: `${(bar.value / max) * 80}%`, minHeight: 3 }}
                aria-hidden="true"
              />
            </div>
            <span className="text-muted-foreground text-[0.6875rem]">{bar.label}</span>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

function Cover({ src, title }: { src?: string | null; title: string }) {
  return (
    <span className="bg-muted relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl p-2 text-center">
      {src ? (
        // Covers can be any URL, so skip the optimizer and its host allowlist.
        <Image src={src} alt="" fill unoptimized className="object-cover" />
      ) : (
        <span
          className="font-heading line-clamp-4 text-sm font-medium"
          aria-hidden="true"
        >
          {title}
        </span>
      )}
    </span>
  );
}

export function NowTile({ className }: { className?: string }) {
  const latest = { ...ONE, sort: ["updatedAt,desc"] };
  const books = useBooks({ ...latest, readingStatus: "READING" });
  const games = useGames({ ...latest, gameStatus: "PLAYING" });

  const rows = [
    ...(books.data?.content ?? []).map((book) => ({
      kind: "Reading",
      title: book.title,
      detail: book.author,
      cover: book.coverImage,
      href: ROUTES.collections.book(book.id),
    })),
    ...(games.data?.content ?? []).map((game) => ({
      kind: "Playing",
      title: game.title,
      detail: formatEnumLabel(game.platform),
      cover: game.coverImage,
      href: ROUTES.collections.game(game.id),
    })),
  ];

  return (
    <Tile
      label="Right now"
      isLoading={books.isLoading || games.isLoading}
      error={books.error ?? games.error}
      emptyText={rows.length === 0 && "Nothing marked as reading or playing."}
      className={className}
    >
      <ul className="space-y-4">
        {rows.map((row) => (
          <li key={row.kind}>
            <Link
              href={row.href}
              className="hover:text-primary focus-visible:ring-ring flex items-center gap-4 rounded-xl outline-none focus-visible:ring-2"
            >
              <span className="w-20 shrink-0">
                <Cover src={row.cover} title={row.title} />
              </span>
              <span className="min-w-0">
                <span className="text-muted-foreground text-xs">{row.kind}</span>
                <span className="font-heading line-clamp-2 text-lg leading-snug font-semibold">
                  {row.title}
                </span>
                {row.detail ? (
                  <span className="text-muted-foreground block truncate text-sm">
                    {row.detail}
                  </span>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

export function RecipesTile({ className }: { className?: string }) {
  const { data, isLoading, error } = useRecipes({ page: 0, size: 4, sort: LATEST });
  const recipes = data?.content ?? [];

  return (
    <Tile
      label="From the cookbook"
      href={ROUTES.collections.recipes}
      hrefLabel="Open cookbook"
      isLoading={isLoading}
      error={error}
      emptyText={recipes.length === 0 && "No recipes yet."}
      className={className}
    >
      <ul className="divide-border divide-y">
        {recipes.map((recipe) => {
          const minutes = (recipe.prepTimeMinutes ?? 0) + (recipe.cookTimeMinutes ?? 0);
          return (
            <li key={recipe.id}>
              <Link
                href={ROUTES.collections.recipe(recipe.id)}
                className="hover:text-primary focus-visible:ring-ring flex items-baseline justify-between gap-3 rounded-lg py-3 outline-none focus-visible:ring-2"
              >
                <span className="font-heading truncate text-base font-medium">
                  {recipe.title}
                </span>
                <span className="text-muted-foreground shrink-0 text-xs">
                  {minutes > 0 ? `${minutes} min` : recipe.ownerUsername}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Tile>
  );
}

const SHELF_SIZE = 6;

export function NewOnShelfTile({ className }: { className?: string }) {
  const books = useBooks({ page: 0, size: SHELF_SIZE, sort: LATEST });
  const games = useGames({ page: 0, size: SHELF_SIZE, sort: LATEST });

  const items = [
    ...(books.data?.content ?? []).map((book) => ({
      ...book,
      href: ROUTES.collections.book(book.id),
    })),
    ...(games.data?.content ?? []).map((game) => ({
      ...game,
      href: ROUTES.collections.game(game.id),
    })),
  ]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, SHELF_SIZE);

  return (
    <Tile
      label="New on the shelf"
      href={ROUTES.collections.root}
      hrefLabel="Open collections"
      isLoading={books.isLoading || games.isLoading}
      error={books.error ?? games.error}
      emptyText={items.length === 0 && "Books and games you add will show up here."}
      className={className}
    >
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="hover:text-primary focus-visible:ring-ring block rounded-xl outline-none focus-visible:ring-2"
            >
              <Cover src={item.coverImage} title={item.title} />
              <span className="mt-2 block truncate text-sm font-medium">
                {item.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Tile>
  );
}
