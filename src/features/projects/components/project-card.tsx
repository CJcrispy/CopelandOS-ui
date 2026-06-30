"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { CalendarDays, GripVertical, Star } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LabelChip } from "@/features/projects/components/label-chip";
import { PriorityBadge } from "@/features/projects/components/priority-badge";
import { ProgressIndicator } from "@/features/projects/components/progress-indicator";
import { formatEnumLabel } from "@/shared/api/enums";
import type { Project, ProjectTask } from "@/shared/api/types";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  tasks?: ProjectTask[];
  onToggleFavorite?: (projectId: string) => void;
  isDragging?: boolean;
}

function formatDueDate(value?: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getTaskProgress(tasks: ProjectTask[]) {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter((task) => task.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

export function ProjectCard({
  project,
  tasks = [],
  onToggleFavorite,
  isDragging,
}: ProjectCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging: isSelfDragging } =
    useDraggable({
      id: `project-${project.id}`,
      data: { type: "project", projectId: project.id, status: project.status },
    });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  const progress = getTaskProgress(tasks);
  const dueDate = formatDueDate(project.dueDate);

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={false}
      animate={{
        scale: isSelfDragging || isDragging ? 1.03 : 1,
        boxShadow:
          isSelfDragging || isDragging
            ? "0 20px 40px -12px rgba(0,0,0,0.45)"
            : "0 4px 12px -4px rgba(0,0,0,0.25)",
      }}
      whileHover={isSelfDragging ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      className={cn(isSelfDragging && "z-50 opacity-90")}
    >
      <Card
        className={cn(
          "group relative overflow-hidden border-border/60 bg-card/90 shadow-sm transition-colors",
          "hover:border-accent/40 hover:bg-card",
          isSelfDragging && "border-accent/50 ring-2 ring-accent/20",
        )}
      >
        <div className="absolute inset-y-0 left-0 w-1 bg-accent/70 opacity-0 transition-opacity group-hover:opacity-100" />

        <CardContent className="space-y-3 p-3.5">
          <div className="flex items-start gap-2">
            <button
              type="button"
              className="mt-0.5 cursor-grab touch-none text-muted-foreground/60 hover:text-muted-foreground active:cursor-grabbing"
              aria-label="Drag project"
              {...listeners}
              {...attributes}
            >
              <GripVertical className="size-4" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={ROUTES.projects.detail(project.id)}
                  className="line-clamp-2 text-sm font-semibold leading-snug tracking-tight hover:text-accent-foreground"
                >
                  {project.title}
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-7 shrink-0"
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onToggleFavorite?.(project.id);
                  }}
                  aria-label={project.favorite ? "Remove from favorites" : "Add to favorites"}
                >
                  <Star
                    className={cn(
                      "size-4",
                      project.favorite
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground/50",
                    )}
                  />
                </Button>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <PriorityBadge priority={project.priority} />
                <span className="rounded-md border border-border/50 bg-muted/30 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {formatEnumLabel(project.category)}
                </span>
              </div>
            </div>
          </div>

          {dueDate ? (
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <CalendarDays className="size-3.5" />
              <span>Due {dueDate}</span>
            </div>
          ) : null}

          <ProgressIndicator value={progress} />

          {project.labels.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {project.labels.slice(0, 3).map((label) => (
                <LabelChip key={label} label={label} />
              ))}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </motion.div>
  );
}
