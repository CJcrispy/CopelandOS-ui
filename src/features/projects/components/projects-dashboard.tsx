"use client";

import { useMemo, useState } from "react";

import { ProjectBoard } from "@/features/projects/components/project-board";
import { ProjectToolbar } from "@/features/projects/components/project-toolbar";
import {
  DEFAULT_PROJECT_FILTERS,
  buildProjectListParams,
  type ProjectFiltersState,
} from "@/features/projects/lib/project-utils";
import { FadeIn } from "@/shared/components/motion";

export function ProjectsDashboard() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<ProjectFiltersState>(DEFAULT_PROJECT_FILTERS);

  const listParams = useMemo(
    () => buildProjectListParams(search, filters),
    [search, filters],
  );

  return (
    <div className="space-y-6">
      <FadeIn>
        <ProjectToolbar
          search={search}
          onSearchChange={setSearch}
          filters={filters}
          onFiltersChange={(next) => setFilters((current) => ({ ...current, ...next }))}
          onResetFilters={() => setFilters(DEFAULT_PROJECT_FILTERS)}
        />
      </FadeIn>
      <FadeIn delay={0.05}>
        <ProjectBoard params={listParams} />
      </FadeIn>
    </div>
  );
}
