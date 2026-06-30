"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardGrid } from "@/shared/components/card-grid";
import { CollectionCard } from "@/shared/components/collection-card";
import { SectionHeader } from "@/shared/components/section-header";
import { useBooks } from "@/shared/api/hooks/use-books";
import { getApiErrorMessage } from "@/shared/api/errors";
import { bookToCollectionItem } from "@/shared/lib/collection-mappers";
import { ROUTES } from "@/shared/constants/routes";
import { LoadingSpinner } from "@/shared/components/loading-spinner";

export function RecentlyAddedBooks() {
  const { data, isLoading, error } = useBooks({ page: 0, size: 3, sort: ["createdAt,desc"] });
  const books = (data?.content ?? []).map(bookToCollectionItem);

  return (
    <Card className="border-border/50 bg-card/50">
      <CardHeader className="pb-4">
        <SectionHeader
          title="Recently Added Books"
          href={ROUTES.collections.books}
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
        ) : books.length === 0 ? (
          <p className="text-sm text-muted-foreground">No books yet.</p>
        ) : (
          <CardGrid columns="3">
            {books.map((book) => (
              <CollectionCard
                key={book.id}
                item={book}
                href={ROUTES.collections.book(book.id)}
              />
            ))}
          </CardGrid>
        )}
      </CardContent>
    </Card>
  );
}
