"use client";

import { ArrowLeft, CalendarRange, Star } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { PriorityBadge, StatusBadge } from "@/features/projects/components/priority-badge";
import { ProgressIndicator } from "@/features/projects/components/progress-indicator";
import { formatProjectDate, getTaskProgress } from "@/features/projects/lib/project-utils";
import { formatEnumLabel } from "@/shared/api/enums";
import type { Project, ProjectTask } from "@/shared/api/types";
import { ShareButton } from "@/shared/components/share-button";
import { ROUTES } from "@/shared/constants/routes";
import { shareLines, shareSection } from "@/shared/lib/share-text";
import { cn } from "@/lib/utils";

interface ProjectHeaderProps {
  project: Project;
  tasks: ProjectTask[];
  onToggleFavorite?: (projectId: string) => void;
}

export function ProjectHeader({ project, tasks, onToggleFavorite }: ProjectHeaderProps) {
  const progress = getTaskProgress(tasks);

  return (
    <div className="space-y-4 border-b border-border/60 pb-6">
      <div className="flex items-center justify-between gap-4">
        <Button variant="ghost" size="sm" className="-ml-2 w-fit" render={<Link href={ROUTES.projects.root} />}>
          <ArrowLeft className="size-4" />
          Back to Projects
        </Button>
        <ShareButton
          size="sm"
          content={{
            title: project.title,
            text: shareLines(
              project.title,
              project.description,
              `Status: ${formatEnumLabel(project.status)}`,
              project.dueDate && `Due: ${formatProjectDate(project.dueDate)}`,
              shareSection(
                "Tasks",
                tasks.map((task) => `${task.status === "DONE" ? "[x]" : "[ ]"} ${task.title}`),
              ),
            ),
          }}
        />
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h1>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 shrink-0"
              onClick={() => onToggleFavorite?.(project.id)}
              aria-label={project.favorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Star
                className={cn(
                  "size-5",
                  project.favorite
                    ? "fill-amber-400 text-amber-400"
                    : "text-muted-foreground/50",
                )}
              />
            </Button>
          </div>

          {project.description ? (
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            <PriorityBadge priority={project.priority} />
            <span className="rounded-md border border-border/50 bg-muted/30 px-2.5 py-1 text-xs font-medium text-muted-foreground">
              {formatEnumLabel(project.category)}
            </span>
          </div>
        </div>

        <div className="w-full max-w-sm space-y-3 rounded-xl border border-border/50 bg-muted/20 p-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <CalendarRange className="size-4 text-muted-foreground" />
            Timeline
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Start</p>
              <p className="font-medium">{formatProjectDate(project.startDate) ?? "—"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Due</p>
              <p className="font-medium">{formatProjectDate(project.dueDate) ?? "—"}</p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-muted-foreground">Owner</p>
              <p className="font-medium">{project.ownerUsername}</p>
            </div>
          </div>
          <ProgressIndicator value={progress} />
        </div>
      </div>
    </div>
  );
}
