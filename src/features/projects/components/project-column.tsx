"use client";

import { useDroppable } from "@dnd-kit/core";

import { Badge } from "@/components/ui/badge";
import { ProjectCard } from "@/features/projects/components/project-card";
import { formatEnumLabel } from "@/shared/api/enums";
import type { Project, ProjectStatus, ProjectTask } from "@/shared/api/types";
import { cn } from "@/lib/utils";

interface ProjectColumnProps {
  status: ProjectStatus;
  projects: Project[];
  taskMap: Record<string, ProjectTask[]>;
  onToggleFavorite?: (projectId: string) => void;
}

export function ProjectColumn({
  status,
  projects,
  taskMap,
  onToggleFavorite,
}: ProjectColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${status}`,
    data: { type: "project-column", status },
  });

  return (
    <div
      className={cn(
        "flex w-full min-w-[260px] flex-col rounded-xl border border-border/50 bg-muted/20 md:min-w-[280px] lg:min-w-[300px]",
        isOver && "border-accent/40 bg-accent/5",
      )}
    >
      <div className="flex items-center justify-between border-b border-border/40 px-3 py-2.5">
        <h3 className="text-sm font-semibold tracking-tight">{formatEnumLabel(status)}</h3>
        <Badge variant="secondary" className="h-5 min-w-5 justify-center px-1.5 text-[11px]">
          {projects.length}
        </Badge>
      </div>

      <div ref={setNodeRef} className="flex min-h-[180px] flex-1 flex-col gap-2.5 p-2.5">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            tasks={taskMap[project.id] ?? []}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
        {projects.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/40 p-4 text-center text-xs text-muted-foreground">
            Drop projects here
          </div>
        ) : null}
      </div>
    </div>
  );
}
