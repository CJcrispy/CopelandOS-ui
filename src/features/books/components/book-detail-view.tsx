"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import { useAuth } from "@/features/auth/context/auth-context";
import { BookCover } from "@/features/books/components/book-cover";
import { BookDialog } from "@/features/books/components/book-dialog";
import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useBook } from "@/shared/api/hooks/use-books";
import { DetailHeader } from "@/shared/components/detail-header";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";
import { shareLines } from "@/shared/lib/share-text";

interface BookDetailViewProps {
  bookId: string;
}

export function BookDetailView({ bookId }: BookDetailViewProps) {
  const { user, hasRole } = useAuth();
  const { data: book, isLoading, error } = useBook(bookId);
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) {
    return (
      <PageContainer className="flex justify-center py-24">
        <LoadingSpinner size="lg" />
      </PageContainer>
    );
  }

  if (error || !book) {
    return (
      <PageContainer className="py-12">
        <p className="text-sm text-destructive">{getApiErrorMessage(error, "Book not found.")}</p>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-8 md:py-12">
      <FadeIn>
        <Link
          href={ROUTES.collections.books}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Books
        </Link>

        <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-2xl border border-border/50 bg-muted shadow-lg lg:mx-0 lg:max-w-none">
            <BookCover book={book} />
          </div>

          <div className="space-y-8">
            <DetailHeader
              title={book.title}
              subtitle={book.subtitle ?? undefined}
              badges={[
                formatEnumLabel(book.genre),
                formatEnumLabel(book.readingStatus),
                formatEnumLabel(book.visibility),
              ]}
              shareText={shareLines(
                book.title,
                book.subtitle,
                book.author && `by ${book.author}`,
                formatEnumLabel(book.genre),
              )}
              onEdit={
                hasRole("OWNER") || user?.id === book.ownerId
                  ? () => setIsEditing(true)
                  : undefined
              }
            />

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Author
                </dt>
                <dd className="mt-1 font-medium">{book.author || "—"}</dd>
              </div>
              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Owner
                </dt>
                <dd className="mt-1 font-medium">{book.ownerUsername}</dd>
              </div>
            </dl>
          </div>
        </div>
      </FadeIn>
      {isEditing ? <BookDialog book={book} onClose={() => setIsEditing(false)} /> : null}
    </PageContainer>
  );
}
