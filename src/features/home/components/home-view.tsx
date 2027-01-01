"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChefHat,
  FolderKanban,
  Gamepad2,
  HeartHandshake,
  SprayCan,
  type LucideIcon,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/auth-context";
import { BookCover } from "@/features/books/components/book-cover";
import { bookColor, spineSize } from "@/features/books/lib";
import {
  CologneAlcove,
  STONE_WALL,
} from "@/features/colognes/components/cologne-alcove";
import { GameBox } from "@/features/games/components/game-box";
import { GAME_CASES } from "@/features/games/lib";
import { HeroDeck, type DeckCard } from "@/features/home/components/hero-deck";
import { RecipeNote } from "@/features/home/components/recipe-note";
import { useBooks } from "@/shared/api/hooks/use-books";
import { useColognes } from "@/shared/api/hooks/use-colognes";
import { useGames } from "@/shared/api/hooks/use-games";
import { useRecipes } from "@/shared/api/hooks/use-recipes";
import type { Book, Game, Recipe } from "@/shared/api/types";
import { CoverImage } from "@/shared/components/cover-image";
import { FamilyScene } from "@/shared/components/family-scene";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

const NEWEST = { page: 0, sort: ["createdAt,desc"] };
/** The deck stops waiting for the newest items after this long. */
const MAX_WAIT_MS = 1500;

const TINTS = {
  books: "bg-[#e7bd6b] text-[#3b2a24]",
  games: "bg-[#1d2530] text-[#fbf6ea]",
  recipes: "bg-[#a8481f] text-[#fbf6ea]",
  calendar: "bg-[#1f5557] text-[#fbf6ea]",
  projects: "bg-[#4d3357] text-[#fbf6ea]",
  household: "bg-[#7d3350] text-[#fbf6ea]",
};

function roomCard(
  title: string,
  href: string,
  icon: LucideIcon,
  tint: string,
): DeckCard {
  const Icon = icon;
  return {
    key: title,
    href,
    kind: "Explore",
    title,
    icon,
    face: (
      <span
        className={cn("absolute inset-0 flex flex-col justify-end p-4 text-left", tint)}
      >
        <Icon strokeWidth={1.25} className="mb-auto ml-auto size-1/2 opacity-80" />
        <span className="font-heading text-lg font-semibold sm:text-2xl">{title}</span>
      </span>
    ),
  };
}

/** One for each place in the deck, used when there is no item to show there. */
const ROOM_CARDS = [
  roomCard("Books", ROUTES.collections.books, BookOpen, TINTS.books),
  roomCard("Games", ROUTES.collections.games, Gamepad2, TINTS.games),
  roomCard("Cookbook", ROUTES.collections.recipes, ChefHat, TINTS.recipes),
  roomCard("Calendar", ROUTES.calendar, Calendar, TINTS.calendar),
  roomCard("Projects", ROUTES.projects.root, FolderKanban, TINTS.projects),
  roomCard("Household", ROUTES.household, HeartHandshake, TINTS.household),
];

function bookCard(book: Book): DeckCard {
  return {
    key: book.id,
    href: ROUTES.collections.book(book.id),
    kind: "Book",
    title: book.title,
    icon: BookOpen,
    face: <BookCover book={book} className="pt-12" />,
  };
}

function gameCard(game: Game): DeckCard {
  return {
    key: game.id,
    href: ROUTES.collections.game(game.id),
    kind: "Game",
    title: game.title,
    icon: Gamepad2,
    face: (
      <CoverImage src={game.coverImage}>
        <span
          className="font-heading absolute inset-0 flex items-center p-4 text-xl leading-tight font-semibold text-white"
          style={{ backgroundColor: GAME_CASES[game.platform].color }}
        >
          <span className="line-clamp-5 wrap-anywhere">{game.title}</span>
        </span>
      </CoverImage>
    ),
  };
}

function recipeCard(recipe: Recipe): DeckCard {
  return {
    key: recipe.id,
    href: ROUTES.collections.recipe(recipe.id),
    kind: "Recipe",
    title: recipe.title,
    icon: ChefHat,
    face: (
      <CoverImage src={recipe.imageUrl}>
        <RecipeNote title={recipe.title} />
      </CoverImage>
    ),
  };
}

interface ShelfPanelProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  tint: string;
  /** Shows the icon instead when there is nothing to put on the shelf. */
  isEmpty: boolean;
  children: React.ReactNode;
}

function ShelfPanel({
  title,
  description,
  href,
  icon: Icon,
  tint,
  isEmpty,
  children,
}: ShelfPanelProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group focus-visible:outline-ring flex h-full flex-col overflow-hidden rounded-3xl outline-offset-4 focus-visible:outline-3",
        tint,
      )}
    >
      <span className="block p-6 pb-0">
        <span className="font-heading flex items-center justify-between text-3xl font-semibold">
          {title}
          <ArrowRight className="size-6 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </span>
        <span className="mt-2 block text-pretty opacity-90">{description}</span>
      </span>
      <span
        aria-hidden
        className="mt-auto flex h-64 items-end justify-center overflow-hidden"
      >
        {isEmpty ? (
          <Icon strokeWidth={1} className="size-36 self-center opacity-70" />
        ) : (
          children
        )}
      </span>
    </Link>
  );
}

const BOX_TURNS = ["rotate-y-[32deg]", "rotate-y-[20deg] z-10", "rotate-y-[-24deg]"];
const NOTE_TILTS = [
  "-rotate-12 group-hover:-rotate-16",
  "z-10 -translate-y-3 group-hover:-translate-y-6",
  "rotate-12 group-hover:rotate-16",
];

export function HomeView() {
  const { isAuthenticated } = useAuth();
  const booksQuery = useBooks({ ...NEWEST, size: 7 });
  const gamesQuery = useGames({ ...NEWEST, size: 3 });
  const recipesQuery = useRecipes({ ...NEWEST, size: 3 });
  const colognes = useColognes().data?.slice(0, 3) ?? [];

  const [isOverdue, setIsOverdue] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsOverdue(true), MAX_WAIT_MS);
    return () => clearTimeout(timer);
  }, []);
  const isLoading =
    booksQuery.isLoading || gamesQuery.isLoading || recipesQuery.isLoading;

  const books = booksQuery.data?.content ?? [];
  const games = gamesQuery.data?.content ?? [];
  const recipes = recipesQuery.data?.content ?? [];

  const cards = [
    books[0] && bookCard(books[0]),
    games[0] && gameCard(games[0]),
    recipes[0] && recipeCard(recipes[0]),
    books[1] && bookCard(books[1]),
    games[1] && gameCard(games[1]),
    recipes[1] && recipeCard(recipes[1]),
  ].map((card, index) => card ?? ROOM_CARDS[index]);

  const signIn = isAuthenticated
    ? { href: ROUTES.dashboard, label: "Go to your home page" }
    : { href: ROUTES.login, label: "Sign in" };

  return (
    <>
      <section className="overflow-x-clip px-4 pt-10 pb-16 text-center sm:px-6 sm:pt-12">
        <h1 className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 mx-auto mb-14 max-w-4xl text-5xl leading-[1.05] font-semibold text-balance motion-safe:duration-700 sm:text-6xl lg:text-7xl">
          Everything we love, <em className="text-primary block">under one roof</em>
        </h1>

        <HeroDeck cards={cards} isDealt={!isLoading || isOverdue} />

        <p className="text-muted-foreground mx-auto max-w-xl text-lg text-pretty">
          The books we&apos;re reading, the games we&apos;re playing and the recipes we
          keep coming back to.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={ROUTES.collections.root}
            className={cn(buttonVariants({ size: "lg" }), "px-5")}
          >
            Look around
            <ArrowRight />
          </Link>
          <Link
            href={signIn.href}
            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "px-5")}
          >
            {signIn.label}
          </Link>
        </div>
      </section>

      <section aria-labelledby="pick-a-shelf" className="pb-16">
        <PageContainer>
          <h2 id="pick-a-shelf" className="mb-8 text-center text-4xl font-semibold">
            Pick a shelf
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <FadeIn>
              <ShelfPanel
                title="Books"
                description="Pull one off the shelf and see what we're reading."
                href={ROUTES.collections.books}
                icon={BookOpen}
                tint={TINTS.books}
                isEmpty={books.length === 0}
              >
                <span className="flex w-full items-end justify-center border-b-12 border-[#7a4f2e]">
                  {books.map((book, index) => {
                    const { width, height } = spineSize(book.id);
                    return (
                      <span
                        key={book.id}
                        className="flex shrink-0 items-center rounded-t-sm py-3 text-[#fbf6ea] shadow-[inset_5px_0_6px_-4px_rgb(255_255_255/0.35),inset_-6px_0_8px_-4px_rgb(0_0_0/0.55)] transition-transform duration-300 [writing-mode:vertical-rl] group-hover:-translate-y-2 motion-reduce:transition-none"
                        style={{
                          width,
                          height: height * 0.75,
                          backgroundColor: bookColor(book.id),
                          transitionDelay: `${index * 30}ms`,
                        }}
                      >
                        <span className="min-h-0 truncate px-2 text-sm font-semibold">
                          {book.title}
                        </span>
                      </span>
                    );
                  })}
                </span>
              </ShelfPanel>
            </FadeIn>

            <FadeIn delay={0.08}>
              <ShelfPanel
                title="Games"
                description="Old favorites, new adventures and a long backlog."
                href={ROUTES.collections.games}
                icon={Gamepad2}
                tint={TINTS.games}
                isEmpty={games.length === 0}
              >
                <span className="flex w-full items-end justify-center border-b-12 border-[#56606e] [--box:9rem] perspective-[1000px]">
                  {games.map((game, index) => (
                    <GameBox
                      key={game.id}
                      game={game}
                      className={cn(
                        "-mx-3 transition-transform duration-500 group-hover:rotate-y-0",
                        BOX_TURNS[index],
                      )}
                    />
                  ))}
                </span>
              </ShelfPanel>
            </FadeIn>

            <FadeIn delay={0.16}>
              <ShelfPanel
                title="Cookbook"
                description="Weeknight dinners and the ones worth the mess."
                href={ROUTES.collections.recipes}
                icon={ChefHat}
                tint={TINTS.recipes}
                isEmpty={recipes.length === 0}
              >
                {recipes.map((recipe, index) => (
                  <span
                    key={recipe.id}
                    className={cn(
                      "relative -mx-6 h-44 w-32 shrink-0 translate-y-3 overflow-hidden rounded-lg shadow-xl transition-transform duration-300 motion-reduce:transition-none",
                      NOTE_TILTS[index],
                    )}
                  >
                    <CoverImage src={recipe.imageUrl}>
                      <RecipeNote title={recipe.title} className="pt-5" />
                    </CoverImage>
                  </span>
                ))}
              </ShelfPanel>
            </FadeIn>

            <FadeIn delay={0.24}>
              <ShelfPanel
                title="Cologne"
                description="Something for every season, and what's running low."
                href={ROUTES.collections.colognes}
                icon={SprayCan}
                tint={STONE_WALL}
                isEmpty={colognes.length === 0}
              >
                <span className="flex h-full items-start gap-6 pt-6">
                  {colognes.map((cologne) => (
                    <CologneAlcove
                      key={cologne.id}
                      cologne={cologne}
                      className="w-28"
                    />
                  ))}
                </span>
              </ShelfPanel>
            </FadeIn>
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="family-corner" className="pb-16">
        <PageContainer>
          <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-3xl p-6 text-center text-white">
            <FamilyScene />
            <div className="absolute inset-0 bg-black/45" aria-hidden />
            <div className="relative max-w-xl">
              <h2 id="family-corner" className="text-4xl font-semibold text-balance">
                {isAuthenticated ? "Welcome back" : "Part of the family?"}
              </h2>
              <p className="mt-3 text-lg text-pretty">
                The calendar, projects and household contacts are kept just for us.
              </p>
              <Link
                href={signIn.href}
                className={cn(buttonVariants({ size: "lg" }), "mt-6 px-5")}
              >
                {signIn.label}
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
