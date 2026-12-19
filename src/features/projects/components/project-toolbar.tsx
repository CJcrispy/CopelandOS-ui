"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { CreateProjectDialog } from "@/features/projects/components/create-project-dialog";
import { ProjectFilters } from "@/features/projects/components/project-filters";
import type { ProjectFiltersState } from "@/features/projects/lib/project-utils";
import { SearchBar } from "@/shared/components/search-bar";

interface ProjectToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  filters: ProjectFiltersState;
  onFiltersChange: (filters: Partial<ProjectFiltersState>) => void;
  onResetFilters: () => void;
}

export function ProjectToolbar({
  search,
  onSearchChange,
  filters,
  onFiltersChange,
  onResetFilters,
}: ProjectToolbarProps) {
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <>
      <div className="space-y-4 border-b border-border/60 pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Projects</h1>
            <p className="text-sm text-muted-foreground">
              Plan, track, and organize personal projects across your workspace.
            </p>
          </div>

          <Button type="button" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" />
            Create Project
          </Button>
        </div>

        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <SearchBar
            value={search}
            onChange={onSearchChange}
            placeholder="Search by title..."
            className="max-w-xl"
          />
          <ProjectFilters
            filters={filters}
            onChange={onFiltersChange}
            onReset={onResetFilters}
          />
        </div>
      </div>

      <CreateProjectDialog open={createOpen} onOpenChange={setCreateOpen} />
    </>
  );
}
