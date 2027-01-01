"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  BOOK_GENRE_OPTIONS,
  READING_STATUS_OPTIONS,
  VISIBILITY_OPTIONS,
} from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  useCreateBook,
  useLookupBooks,
  useUpdateBook,
} from "@/shared/api/hooks/use-books";
import type { Book, BookMatch } from "@/shared/api/types";
import {
  EnumOptions,
  Field,
  coverImageSchema,
  selectClassName,
} from "@/shared/components/form-field";
import { LookupSearch } from "@/shared/components/lookup-search";

const schema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(255),
  subtitle: z.string().trim().max(255),
  author: z.string().trim().max(255),
  coverImage: coverImageSchema,
  readingStatus: z.enum(READING_STATUS_OPTIONS),
  genre: z.enum(BOOK_GENRE_OPTIONS),
  visibility: z.enum(VISIBILITY_OPTIONS),
});

type FormValues = z.infer<typeof schema>;

interface BookDialogProps {
  /** Leave out to add a new book. */
  book?: Book;
  onClose: () => void;
  onSaved?: (book: Book) => void;
}

export function BookDialog({ book, onClose, onSaved }: BookDialogProps) {
  const createBook = useCreateBook();
  const updateBook = useUpdateBook(book?.id ?? "");
  const save = book ? updateBook : createBook;
  const lookup = useLookupBooks();

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: book?.title ?? "",
      subtitle: book?.subtitle ?? "",
      author: book?.author ?? "",
      coverImage: book?.coverImage ?? "",
      readingStatus: book?.readingStatus ?? "WANT_TO_READ",
      genre: book?.genre ?? "OTHER",
      visibility: book?.visibility ?? "PRIVATE",
    },
  });

  const fillIn = (match: BookMatch) =>
    reset({
      ...getValues(),
      title: match.title,
      subtitle: match.subtitle ?? "",
      author: match.author ?? "",
      coverImage: match.coverImage ?? "",
      genre: match.genre,
    });

  // Emptied fields go as "": the API ignores null, so null would keep the old value.
  const onSubmit = (values: FormValues) =>
    save.mutate(values, {
      onSuccess: (saved) => {
        onClose();
        onSaved?.(saved);
      },
    });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{book ? "Edit book" : "Add a book"}</DialogTitle>
          <DialogDescription>Only the title is required.</DialogDescription>
        </DialogHeader>

        {book ? null : (
          <LookupSearch
            id="book-lookup"
            label="Search by title or author"
            search={lookup}
            describe={(match) =>
              [match.author, match.firstPublishYear].filter(Boolean).join(" · ")
            }
            onPick={fillIn}
          />
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Field id="book-title" label="Title" error={errors.title?.message}>
            <Input id="book-title" {...register("title")} />
          </Field>
          <Field id="book-subtitle" label="Subtitle" error={errors.subtitle?.message}>
            <Input id="book-subtitle" {...register("subtitle")} />
          </Field>
          <Field id="book-author" label="Author" error={errors.author?.message}>
            <Input id="book-author" {...register("author")} />
          </Field>
          <Field
            id="book-cover"
            label="Cover image link"
            error={errors.coverImage?.message}
          >
            <Input
              id="book-cover"
              inputMode="url"
              placeholder="https://"
              {...register("coverImage")}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field id="book-status" label="Reading status">
              <select
                id="book-status"
                className={selectClassName}
                {...register("readingStatus")}
              >
                <EnumOptions values={READING_STATUS_OPTIONS} />
              </select>
            </Field>
            <Field id="book-genre" label="Genre">
              <select
                id="book-genre"
                className={selectClassName}
                {...register("genre")}
              >
                <EnumOptions values={BOOK_GENRE_OPTIONS} />
              </select>
            </Field>
            <Field id="book-visibility" label="Visibility">
              <select
                id="book-visibility"
                className={selectClassName}
                {...register("visibility")}
              >
                <EnumOptions values={VISIBILITY_OPTIONS} />
              </select>
            </Field>
          </div>

          {save.error ? (
            <p role="alert" className="text-destructive text-sm">
              {getApiErrorMessage(save.error)}
            </p>
          ) : null}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={save.isPending}>
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
