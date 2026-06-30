"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";

import { toast } from "sonner";

import { ProjectCard } from "@/features/projects/components/project-card";
import { ProjectColumn } from "@/features/projects/components/project-column";
import { PROJECT_STATUSES } from "@/features/projects/constants";
import { groupProjectsByStatus } from "@/features/projects/lib/project-utils";
import { getApiErrorMessage } from "@/shared/api/errors";
import { useProjects, useUpdateProject } from "@/shared/api/hooks/use-projects";
import type { ListProjectsParams, Project, ProjectStatus } from "@/shared/api/types";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { cn } from "@/lib/utils";

interface ProjectBoardProps {
  params: ListProjectsParams;
}

export function ProjectBoard({ params }: ProjectBoardProps) {
  const { data, isLoading, error } = useProjects(params);
  const updateProject = useUpdateProject();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects = useMemo(() => data?.content ?? [], [data?.content]);

  const grouped = useMemo(
    () => groupProjectsByStatus(projects, PROJECT_STATUSES),
    [projects],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const projectId = String(event.active.data.current?.projectId ?? "");
    const project = projects.find((item) => item.id === projectId) ?? null;
    setActiveProject(project);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveProject(null);

    const projectId = String(event.active.data.current?.projectId ?? "");
    const overData = event.over?.data.current;

    if (!projectId || !overData) return;

    const nextStatus =
      overData.type === "project-column"
        ? (overData.status as ProjectStatus)
        : overData.type === "project"
          ? (overData.status as ProjectStatus)
          : null;

    if (!nextStatus) return;

    const current = projects.find((project) => project.id === projectId);
    if (!current || current.status === nextStatus) return;

    try {
      await updateProject.mutateAsync({ id: projectId, body: { status: nextStatus } });
    } catch (dragError) {
      toast.error(getApiErrorMessage(dragError, "Unable to move project."));
    }
  };

  const handleToggleFavorite = async (projectId: string) => {
    const project = projects.find((item) => item.id === projectId);
    if (!project) return;

    try {
      await updateProject.mutateAsync({
        id: projectId,
        body: { favorite: !project.favorite },
      });
    } catch (favoriteError) {
      toast.error(getApiErrorMessage(favoriteError, "Unable to update favorite."));
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
        {getApiErrorMessage(error)}
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div
        className={cn(
          "flex gap-3 overflow-x-auto pb-2",
          "max-md:flex-col max-md:overflow-x-visible",
        )}
      >
        {PROJECT_STATUSES.map((status) => (
          <ProjectColumn
            key={status}
            status={status}
            projects={grouped[status]}
            taskMap={{}}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>

      <DragOverlay>
        {activeProject ? (
          <div className="w-[300px] rotate-1">
            <ProjectCard project={activeProject} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
