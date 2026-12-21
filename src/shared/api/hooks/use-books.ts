"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { booksApi } from "@/shared/api/services/books";
import { queryKeys } from "@/shared/api/query-keys";
import type { BookCreateRequest, BookUpdateRequest, ListBooksParams } from "@/shared/api/types";

export function useBooks(params: ListBooksParams) {
  return useQuery({
    queryKey: queryKeys.books.list(params),
    queryFn: () => booksApi.list(params),
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: queryKeys.books.detail(id),
    queryFn: () => booksApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: BookCreateRequest) => booksApi.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.books.all });
    },
  });
}

export function useUpdateBook(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: BookUpdateRequest) => booksApi.update(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.books.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.books.all });
    },
  });
}

export function useLookupBooks() {
  return useMutation({ mutationFn: (q: string) => booksApi.lookup(q) });
}
