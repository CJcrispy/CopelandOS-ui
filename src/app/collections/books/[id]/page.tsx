import type { Metadata } from "next";

import { BookDetailView } from "@/features/books/components/book-detail-view";

export const metadata: Metadata = {
  title: "Book Details",
};

interface BookDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { id } = await params;
  return <BookDetailView bookId={id} />;
}
