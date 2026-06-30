"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
import { Label } from "@/components/ui/label";
import { useCreateBook } from "@/shared/api/hooks/use-books";
import {
  BOOK_GENRE_OPTIONS,
  VISIBILITY_OPTIONS,
  formatEnumLabel,
} from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import type { BookCreateRequest } from "@/shared/api/types";
import { ROUTES } from "@/shared/constants/routes";

const selectClassName =
  "flex h-10 w-full rounded-md border border-border/60 bg-background/60 px-3 text-sm outline-none focus-visible:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent/20";

const schema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(255),
  genre: z.enum(BOOK_GENRE_OPTIONS),
  visibility: z.enum(VISIBILITY_OPTIONS),
});

type FormValues = z.infer<typeof schema>;

interface CreateBookDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateBookDialog({ open, onOpenChange }: CreateBookDialogProps) {
  const router = useRouter();
  const createBook = useCreateBook();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      genre: "OTHER",
      visibility: "PRIVATE",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setError(null);

    try {
      const body: BookCreateRequest = values;
      const book = await createBook.mutateAsync(body);
      reset();
      onOpenChange(false);
      router.push(ROUTES.collections.book(book.id));
    } catch (submitError) {
      setError(getApiErrorMessage(submitError));
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          reset();
          setError(null);
        }
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Book</DialogTitle>
          <DialogDescription>
            Create a book with the required fields. You can add more details on the
            detail page.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="book-title">Title</Label>
            <Input id="book-title" {...register("title")} />
            {errors.title ? (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="book-genre">Genre</Label>
            <select id="book-genre" className={selectClassName} {...register("genre")}>
              {BOOK_GENRE_OPTIONS.map((genre) => (
                <option key={genre} value={genre}>
                  {formatEnumLabel(genre)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="book-visibility">Visibility</Label>
            <select
              id="book-visibility"
              className={selectClassName}
              {...register("visibility")}
            >
              {VISIBILITY_OPTIONS.map((visibility) => (
                <option key={visibility} value={visibility}>
                  {formatEnumLabel(visibility)}
                </option>
              ))}
            </select>
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || createBook.isPending}>
              Create Book
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
