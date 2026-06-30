"use client";

import { useMemo, useState } from "react";

import { CreateBookDialog } from "@/features/books/components/create-book-dialog";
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
import { bookToCollectionItem } from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";

const GENRE_FILTERS = enumToFilterOptions(BOOK_GENRE_OPTIONS);
const STATUS_FILTERS = enumToFilterOptions(READING_STATUS_OPTIONS);

export function BooksCollection() {
  const [createOpen, setCreateOpen] = useState(false);
  const [params, setParams] = useState<ListBooksParams>({
    page: 0,
    size: 9,
    sort: ["createdAt,desc"],
  });

  const { data, isLoading, error } = useBooks(params);

  const items = useMemo(
    () => (data?.content ?? []).map(bookToCollectionItem),
    [data?.content],
  );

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
        onSearchChange={(title) => setParams((current) => ({ ...current, page: 0, title }))}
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
      />

      <CreateBookDialog open={createOpen} onOpenChange={setCreateOpen} />
    </PageContainer>
  );
}

export { GENRE_FILTERS, STATUS_FILTERS, formatEnumLabel };
