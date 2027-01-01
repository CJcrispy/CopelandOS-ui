"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  CologneAlcove,
  STONE_WALL,
} from "@/features/colognes/components/cologne-alcove";
import { CologneDialog } from "@/features/colognes/components/cologne-dialog";
import { filterColognes, stockWarning } from "@/features/colognes/lib";
import { SEASON_OPTIONS, enumToFilterOptions } from "@/shared/api/enums";
import { useColognes } from "@/shared/api/hooks/use-colognes";
import type { Season } from "@/shared/api/types";
import { ApiCollectionView } from "@/shared/components/api-collection-view";
import { PageContainer } from "@/shared/components/page-container";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

const SEASON_FILTERS = enumToFilterOptions(SEASON_OPTIONS);

export function ColognesCollection() {
  const router = useRouter();
  const { data, isLoading, error } = useColognes();
  const [search, setSearch] = useState("");
  const [season, setSeason] = useState<Season | "">("");
  const [isAdding, setIsAdding] = useState(false);

  const colognes = filterColognes(data ?? [], search, season);

  return (
    <PageContainer className="py-8 md:py-12">
      <ApiCollectionView
        title="Cologne"
        description="Every bottle, what it smells like, and how much is left."
        items={colognes.map(({ id, name }) => ({ id, title: name }))}
        isLoading={isLoading}
        error={error}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name, house or note..."
        filters={SEASON_FILTERS}
        filterValue={season}
        onFilterChange={(value) => setSeason(value as Season | "")}
        pageIndex={0}
        onPageChange={() => {}}
        getHref={ROUTES.collections.cologne}
        emptyIconName="SprayCan"
        emptyTitle="No bottles found"
        emptyDescription={
          data?.length
            ? "Try adjusting your search or filters."
            : "Bottles you add will stand here."
        }
        onCreateClick={() => setIsAdding(true)}
      >
        <ul
          className={cn(
            "grid grid-cols-2 gap-x-5 gap-y-10 rounded-3xl p-5 sm:grid-cols-3 sm:gap-x-8 sm:p-10 lg:grid-cols-5",
            STONE_WALL,
          )}
        >
          {colognes.map((cologne) => (
            <li key={cologne.id}>
              <Link
                href={ROUTES.collections.cologne(cologne.id)}
                className="group block rounded-sm outline-offset-6 focus-visible:outline-3 focus-visible:outline-white"
              >
                <CologneAlcove cologne={cologne} />
                <span className="mt-4 block text-center">
                  <span className="font-heading line-clamp-2 text-lg leading-snug font-medium wrap-anywhere">
                    {cologne.name}
                  </span>
                  {cologne.house ? (
                    <span className="block truncate text-sm text-white/70">
                      {cologne.house}
                    </span>
                  ) : null}
                  <span className="mt-1 block text-sm text-[#f3c27a]">
                    {stockWarning(cologne)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </ApiCollectionView>

      {isAdding ? (
        <CologneDialog
          onClose={() => setIsAdding(false)}
          onSaved={(cologne) => router.push(ROUTES.collections.cologne(cologne.id))}
        />
      ) : null}
    </PageContainer>
  );
}
