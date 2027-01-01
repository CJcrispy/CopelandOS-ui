"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { BookCover } from "@/features/books/components/book-cover";
import { bookColor, nearestIndex, shelfStops, spineSize } from "@/features/books/lib";
import { formatEnumLabel } from "@/shared/api/enums";
import type { Book } from "@/shared/api/types";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

const COVER_WIDTH = 180;

/** Opens on the book being read, otherwise the middle of the shelf. */
function initialIndex(books: Book[]) {
  const reading = books.findIndex((book) => book.readingStatus === "READING");
  return reading >= 0 ? reading : Math.floor((books.length - 1) / 2);
}

/** Remount with a new `key` when the list of books changes. */
export function Bookshelf({ books }: { books: Book[] }) {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState(() => initialIndex(books));
  const shelfRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(openIndex);
  // Set while the shelf scrolls to a chosen book, so books on the way stay closed.
  const targetRef = useRef<number | null>(null);

  const sizes = useMemo(() => books.map((book) => spineSize(book.id)), [books]);
  const book = books[openIndex];

  const getStops = useCallback(() => {
    const shelf = shelfRef.current;
    if (!shelf) return [];
    return shelfStops(
      sizes.map((size) => size.width),
      COVER_WIDTH,
      parseFloat(getComputedStyle(shelf).paddingLeft),
      shelf.clientWidth,
    );
  }, [sizes]);

  const open = (index: number) => {
    openRef.current = index;
    setOpenIndex(index);
  };

  const goTo = (index: number) => {
    const next = Math.min(books.length - 1, Math.max(0, index));
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetRef.current = next;
    open(next);
    shelfRef.current?.scrollTo({
      left: getStops()[next],
      behavior: isReduced ? "auto" : "smooth",
    });
  };

  // Keeps the open book centred at first and whenever the shelf changes width.
  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const observer = new ResizeObserver(() => {
      targetRef.current = openRef.current;
      shelf.scrollLeft = getStops()[openRef.current];
    });
    observer.observe(shelf);

    const release = () => {
      targetRef.current = null;
    };
    shelf.addEventListener("scrollend", release);
    return () => {
      observer.disconnect();
      shelf.removeEventListener("scrollend", release);
    };
  }, [getStops]);

  const handleScroll = () => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const stops = getStops();
    if (targetRef.current !== null) {
      // Covers browsers without the scrollend event.
      if (Math.abs(stops[targetRef.current] - shelf.scrollLeft) < 2) {
        targetRef.current = null;
      }
      return;
    }
    const nearest = nearestIndex(stops, shelf.scrollLeft);
    if (nearest !== openRef.current) open(nearest);
  };

  const releaseTarget = () => {
    targetRef.current = null;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowLeft: openIndex - 1,
      ArrowRight: openIndex + 1,
      Home: 0,
      End: books.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = Math.min(books.length - 1, Math.max(0, next));
    goTo(index);
    event.currentTarget
      .querySelectorAll<HTMLButtonElement>("button")
      [index].focus({ preventScroll: true });
  };

  return (
    <section
      aria-label="Bookshelf"
      className="border-border bg-card overflow-hidden rounded-3xl border"
    >
      <div
        ref={shelfRef}
        role="group"
        aria-label="Books. Use the left and right arrow keys to browse."
        onScroll={handleScroll}
        onWheel={releaseTarget}
        onTouchStart={releaseTarget}
        onPointerDown={releaseTarget}
        onKeyDown={handleKeyDown}
        className="flex h-[21rem] [scrollbar-width:none] items-end overflow-x-auto overflow-y-hidden perspective-[1100px]"
        style={{ paddingInline: `max(1rem, calc(50% - ${COVER_WIDTH / 2 + 24}px))` }}
      >
        {books.map((item, index) => {
          const isOpen = index === openIndex;
          const { width, height } = sizes[index];

          return (
            <button
              key={item.id}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              aria-current={isOpen ? "true" : undefined}
              aria-label={
                isOpen
                  ? `Open ${item.title}`
                  : [item.title, item.author].filter(Boolean).join(" by ")
              }
              onClick={() =>
                isOpen ? router.push(ROUTES.collections.book(item.id)) : goTo(index)
              }
              className="group focus-visible:outline-ring relative flex shrink-0 cursor-pointer -outline-offset-2 transition-[width] duration-300 ease-out focus-visible:z-10 focus-visible:outline-3 motion-reduce:transition-none"
              style={{ width: isOpen ? width + COVER_WIDTH : width, height }}
            >
              {/* Vertical text: px and border-x act on the top and bottom here. */}
              <span
                className={cn(
                  "flex h-full shrink-0 items-center justify-between gap-3 overflow-hidden rounded-t-sm px-4 text-[#fbf6ea] shadow-[inset_5px_0_6px_-4px_rgb(255_255_255/0.35),inset_-6px_0_8px_-4px_rgb(0_0_0/0.55)] transition-transform duration-200 [writing-mode:vertical-rl] motion-reduce:transition-none",
                  !isOpen && "group-hover:-translate-y-2",
                )}
                style={{ width, backgroundColor: bookColor(item.id) }}
              >
                <span className="min-h-0 flex-1 truncate border-x border-current/40 px-3 text-left text-sm font-semibold">
                  {item.title}
                </span>
              </span>
              <span
                className={cn(
                  "absolute inset-y-0 origin-left overflow-hidden rounded-tr-sm shadow-lg transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
                  isOpen ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                style={{
                  left: width,
                  width: COVER_WIDTH,
                  transform: isOpen ? "none" : "rotateY(90deg)",
                }}
              >
                {/* Only nearby covers are loaded. */}
                {Math.abs(index - openIndex) <= 4 ? <BookCover book={item} /> : null}
              </span>
            </button>
          );
        })}
      </div>

      <div className="h-4 bg-gradient-to-b from-[#9a6b42] to-[#5d3c22] shadow-[0_8px_14px_-6px_rgb(0_0_0/0.5)]" />

      <div className="flex items-center justify-between gap-3 p-5">
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Previous book"
          disabled={openIndex === 0}
          onClick={() => goTo(openIndex - 1)}
        >
          <ChevronLeft />
        </Button>
        <div className="min-w-0 space-y-1 text-center">
          <div aria-live="polite">
            <h2 className="font-heading text-xl font-semibold wrap-anywhere">
              {book.title}
            </h2>
            <p className="text-muted-foreground text-sm">
              {[book.author, formatEnumLabel(book.readingStatus)]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
          <Link
            href={ROUTES.collections.book(book.id)}
            className={cn(buttonVariants({ size: "lg" }), "mt-2 px-4")}
          >
            Open book
          </Link>
        </div>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Next book"
          disabled={openIndex === books.length - 1}
          onClick={() => goTo(openIndex + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
    </section>
  );
}
