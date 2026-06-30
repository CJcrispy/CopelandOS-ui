import type { Metadata } from "next";

import { BooksCollection } from "@/features/books/components/books-collection";

export const metadata: Metadata = {
  title: "Books",
  description: "Browse the family book collection.",
};

export default function BooksPage() {
  return <BooksCollection />;
}
