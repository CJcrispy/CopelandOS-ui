import { bookColor } from "@/features/books/lib";
import type { Book } from "@/shared/api/types";
import { CoverImage } from "@/shared/components/cover-image";
import { cn } from "@/lib/utils";

interface BookCoverProps {
  book: Book;
  /** For the cloth cover, e.g. to leave room for a label. */
  className?: string;
}

/** Fills its parent. Draws a cloth cover when there is no image or it fails to load. */
export function BookCover({ book, className }: BookCoverProps) {
  return (
    <CoverImage src={book.coverImage}>
      <span
        className={cn(
          "absolute inset-0 flex flex-col justify-between gap-2 p-4 text-left text-[#fbf6ea]",
          className,
        )}
        style={{ backgroundColor: bookColor(book.id) }}
      >
        <span className="font-heading line-clamp-5 text-lg leading-tight font-semibold wrap-anywhere">
          {book.title}
        </span>
        <span className="line-clamp-2 border-t border-current/40 pt-2 text-xs">
          {book.author}
        </span>
      </span>
    </CoverImage>
  );
}
