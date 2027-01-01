"use client";

import { FamilyBanner } from "@/features/dashboard/components/family-banner";
import {
  BookshelfTile,
  FinishedWheelTile,
  NewOnShelfTile,
  NowTile,
  NumbersTile,
  RecipesTile,
} from "@/features/dashboard/components/library-tiles";
import {
  DueDatesTile,
  FocusTile,
  NextStepsTile,
} from "@/features/dashboard/components/project-tiles";
import { pickFocusProject } from "@/features/projects/lib/project-utils";
import { useProjects } from "@/shared/api/hooks/use-projects";

export function DashboardView() {
  // shortcut: reads the newest 100 projects, the same cap as the project board
  const { data, isLoading, error } = useProjects({
    page: 0,
    size: 100,
    sort: ["createdAt,desc"],
  });
  const projects = data?.content ?? [];
  const focus = pickFocusProject(projects);
  const active = projects.filter((project) => project.status === "IN_PROGRESS").length;

  return (
    <div className="space-y-4">
      <FamilyBanner />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        <FocusTile
          project={focus}
          isLoading={isLoading}
          error={error}
          className="xl:col-span-5"
        />
        <NextStepsTile
          project={focus}
          isLoading={isLoading}
          className="xl:col-span-4"
        />
        <NumbersTile
          activeProjects={data ? active : undefined}
          className="xl:col-span-3"
        />

        <FinishedWheelTile
          projects={projects}
          projectsLoading={isLoading}
          projectsError={error}
          className="xl:col-span-3"
        />
        <BookshelfTile className="xl:col-span-3" />
        <NowTile className="xl:col-span-3" />
        <DueDatesTile
          projects={projects}
          isLoading={isLoading}
          error={error}
          className="xl:col-span-3"
        />

        <RecipesTile className="xl:col-span-4" />
        <NewOnShelfTile className="md:col-span-2 xl:col-span-8" />
      </div>
    </div>
  );
}
