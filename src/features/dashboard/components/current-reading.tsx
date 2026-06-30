"use client";

import { BookMarked } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useBooks } from "@/shared/api/hooks/use-books";
import { LoadingSpinner } from "@/shared/components/loading-spinner";

export function CurrentReading() {
  const { data, isLoading, error } = useBooks({
    page: 0,
    size: 1,
    readingStatus: "READING",
    sort: ["updatedAt,desc"],
  });

  const currentBook = data?.content[0];

  if (isLoading) {
    return (
      <Card className="border-border/60">
        <CardContent className="flex justify-center py-10">
          <LoadingSpinner />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-border/60">
        <CardContent className="py-6">
          <p className="text-sm text-destructive">{getApiErrorMessage(error)}</p>
        </CardContent>
      </Card>
    );
  }

  if (!currentBook) {
    return (
      <Card className="border-border/60">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center gap-2">
            <BookMarked className="size-4 text-muted-foreground" aria-hidden="true" />
            <CardTitle className="text-base font-medium">Current Reading</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No books marked as reading.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/60">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center gap-2">
          <BookMarked className="size-4 text-muted-foreground" aria-hidden="true" />
          <CardTitle className="text-base font-medium">Current Reading</CardTitle>
        </div>
        <Badge variant="secondary">{formatEnumLabel(currentBook.readingStatus)}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="font-medium">{currentBook.title}</p>
          <p className="text-sm text-muted-foreground">{currentBook.author ?? "—"}</p>
        </div>
      </CardContent>
    </Card>
  );
}
