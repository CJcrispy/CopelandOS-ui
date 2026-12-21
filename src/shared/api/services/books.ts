import { apiRequest } from "@/shared/api/client";
import type {
  Book,
  BookMatch,
  BookCreateRequest,
  BookUpdateRequest,
  ListBooksParams,
  PageResponse,
} from "@/shared/api/types";

export const booksApi = {
  list(params?: ListBooksParams) {
    return apiRequest<PageResponse<Book>>({
      method: "GET",
      url: "/books",
      params,
    });
  },

  getById(id: string) {
    return apiRequest<Book>({
      method: "GET",
      url: `/books/${id}`,
    });
  },

  create(body: BookCreateRequest) {
    return apiRequest<Book>({
      method: "POST",
      url: "/books",
      data: body,
    });
  },

  update(id: string, body: BookUpdateRequest) {
    return apiRequest<Book>({
      method: "PATCH",
      url: `/books/${id}`,
      data: body,
    });
  },

  remove(id: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/books/${id}`,
    });
  },

  /** Finds books by name to fill in the add form. Nothing is saved. */
  lookup(q: string) {
    return apiRequest<BookMatch[]>({
      method: "GET",
      url: "/lookup/books",
      params: { q },
    });
  },
};
