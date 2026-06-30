"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useBook } from "@/shared/api/hooks/use-books";
import { DetailHeader } from "@/shared/components/detail-header";
import { FadeIn } from "@/shared/components/motion";
import { PageContainer } from "@/shared/components/page-container";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";

interface BookDetailViewProps {
  bookId: string;
}

export function BookDetailView({ bookId }: BookDetailViewProps) {
  const { data: book, isLoading, error } = useBook(bookId);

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
            {book.coverImage ? (
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 80vw, 320px"
                priority
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
                {book.title}
              </div>
            )}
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
            />

            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-muted/20 p-4">
                <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Author
                </dt>
                <dd className="mt-1 font-medium">{book.author ?? "—"}</dd>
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
    </PageContainer>
  );
}
