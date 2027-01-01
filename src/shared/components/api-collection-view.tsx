"use client";

import { type LucideIcon } from "lucide-react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CardGrid } from "@/shared/components/card-grid";
import { CollectionCard } from "@/shared/components/collection-card";
import { EmptyCollection } from "@/shared/components/empty-collection";
import { FadeIn } from "@/shared/components/motion";
import { FilterBar, type FilterOption } from "@/shared/components/filter-bar";
import { PageHeader } from "@/shared/components/page-header";
import { Pagination } from "@/shared/components/pagination";
import { SearchBar } from "@/shared/components/search-bar";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { useAuth } from "@/features/auth/context/auth-context";
import { getApiErrorMessage } from "@/shared/api/errors";
import type { PageMetadata } from "@/shared/api/types";
import { getNavIcon } from "@/shared/lib/nav-icons";
import type { CollectionItem } from "@/shared/types";

interface ApiCollectionViewProps {
  title: string;
  description: string;
  items: CollectionItem[];
  page?: PageMetadata;
  isLoading?: boolean;
  error?: unknown;
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters?: FilterOption[];
  filterValue?: string;
  onFilterChange?: (value: string) => void;
  /** Use instead of `filters` when one row of buttons is not enough. */
  filterControls?: React.ReactNode;
  pageIndex: number;
  onPageChange: (page: number) => void;
  getHref: (id: string) => string;
  emptyIconName: string;
  emptyTitle: string;
  emptyDescription: string;
  aspect?: "portrait" | "landscape";
  onCreateClick?: () => void;
  /** Extra controls next to "Add new". */
  actions?: React.ReactNode;
  /** Shown instead of the card grid when there are items. */
  children?: React.ReactNode;
}

export function ApiCollectionView({
  title,
  description,
  items,
  page,
  isLoading,
  error,
  search,
  onSearchChange,
  searchPlaceholder = "Search collection...",
  filters = [],
  filterValue = "",
  onFilterChange,
  filterControls,
  pageIndex,
  onPageChange,
  getHref,
  emptyIconName,
  emptyTitle,
  emptyDescription,
  aspect = "portrait",
  onCreateClick,
  actions,
  children,
}: ApiCollectionViewProps) {
  const { isAuthenticated } = useAuth();
  const EmptyIcon = getNavIcon(emptyIconName) as LucideIcon;

  const totalPages = Math.max(1, page?.totalPages ?? 1);

  return (
    <div className="space-y-8">
      <FadeIn>
        <PageHeader
          title={title}
          description={description}
          actions={
            <>
              {actions}
              {isAuthenticated && onCreateClick ? (
                <Button type="button" onClick={onCreateClick}>
                  <Plus className="size-4" />
                  Add new
                </Button>
              ) : null}
            </>
          }
        />
      </FadeIn>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar
          value={search}
          onChange={onSearchChange}
          placeholder={searchPlaceholder}
          className="max-w-xl"
        />
        {filters.length > 0 && onFilterChange ? (
          <FilterBar options={filters} value={filterValue} onChange={onFilterChange} />
        ) : null}
        {filterControls}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      ) : error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          {getApiErrorMessage(error)}
        </div>
      ) : items.length > 0 ? (
        <>
          {children ?? (
            <CardGrid columns="3">
              {items.map((item, index) => (
                <FadeIn key={item.id} delay={index * 0.04}>
                  <CollectionCard
                    item={item}
                    href={getHref(item.id)}
                    aspect={aspect}
                  />
                </FadeIn>
              ))}
            </CardGrid>
          )}
          <Pagination
            page={pageIndex + 1}
            totalPages={totalPages}
            onPageChange={(nextPage) => onPageChange(nextPage - 1)}
          />
        </>
      ) : (
        <EmptyCollection
          icon={EmptyIcon}
          title={emptyTitle}
          description={emptyDescription}
        />
      )}
    </div>
  );
}
