"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { Bookshelf } from "@/features/books/components/bookshelf";
import { BookDialog } from "@/features/books/components/book-dialog";
import { useBooks } from "@/shared/api/hooks/use-books";
import {
  BOOK_GENRE_OPTIONS,
  READING_STATUS_OPTIONS,
  enumToFilterOptions,
  formatEnumLabel,
} from "@/shared/api/enums";
import type { BookGenre, ListBooksParams } from "@/shared/api/types";
import { ApiCollectionView } from "@/shared/components/api-collection-view";
import { PageContainer } from "@/shared/components/page-container";
import { ViewToggle, type CollectionViewMode } from "@/shared/components/view-toggle";
import { bookToCollectionItem } from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";

const GENRE_FILTERS = enumToFilterOptions(BOOK_GENRE_OPTIONS);
const STATUS_FILTERS = enumToFilterOptions(READING_STATUS_OPTIONS);

const PAGE_SIZES = { shelf: 60, cards: 9 };

export function BooksCollection() {
  const router = useRouter();
  const [createOpen, setCreateOpen] = useState(false);
  const [view, setView] = useState<CollectionViewMode>("shelf");
  const [params, setParams] = useState<ListBooksParams>({
    page: 0,
    size: PAGE_SIZES.shelf,
    sort: ["createdAt,desc"],
  });

  const { data, isLoading, error } = useBooks(params);

  const books = useMemo(() => data?.content ?? [], [data?.content]);
  const items = useMemo(() => books.map(bookToCollectionItem), [books]);

  const changeView = (next: CollectionViewMode) => {
    setView(next);
    setParams((current) => ({ ...current, page: 0, size: PAGE_SIZES[next] }));
  };

  return (
    <PageContainer className="py-8 md:py-12">
      <ApiCollectionView
        title="Books"
        description="Stories and shelves from the family library."
        items={items}
        page={data?.page}
        isLoading={isLoading}
        error={error}
        search={params.title ?? ""}
        onSearchChange={(title) =>
          setParams((current) => ({ ...current, page: 0, title }))
        }
        searchPlaceholder="Search by title..."
        filters={GENRE_FILTERS}
        filterValue={params.genre ?? ""}
        onFilterChange={(genre) =>
          setParams((current) => ({
            ...current,
            page: 0,
            genre: (genre || undefined) as BookGenre | undefined,
          }))
        }
        pageIndex={params.page ?? 0}
        onPageChange={(page) => setParams((current) => ({ ...current, page }))}
        getHref={ROUTES.collections.book}
        emptyIconName="BookOpen"
        emptyTitle="No books found"
        emptyDescription="Try adjusting your search or filters."
        onCreateClick={() => setCreateOpen(true)}
        actions={<ViewToggle value={view} onChange={changeView} />}
      >
        {view === "shelf" && books.length > 0 ? (
          <Bookshelf key={books.map((book) => book.id).join()} books={books} />
        ) : undefined}
      </ApiCollectionView>

      {createOpen ? (
        <BookDialog
          onClose={() => setCreateOpen(false)}
          onSaved={(book) => router.push(ROUTES.collections.book(book.id))}
        />
      ) : null}
    </PageContainer>
  );
}

export { GENRE_FILTERS, STATUS_FILTERS, formatEnumLabel };
