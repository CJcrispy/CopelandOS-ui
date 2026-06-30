"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { CalendarDays, CheckCircle2, Circle, GripVertical } from "lucide-react";
import { motion } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import { PriorityBadge } from "@/features/projects/components/priority-badge";
import type { ProjectTask } from "@/shared/api/types";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: ProjectTask;
  isDragging?: boolean;
}

function formatDueDate(value?: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function TaskCard({ task, isDragging }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging: isSelfDragging } =
    useDraggable({
      id: `task-${task.id}`,
      data: { type: "task", taskId: task.id, status: task.status },
    });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  const dueDate = formatDueDate(task.dueDate);

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      animate={{
        scale: isSelfDragging || isDragging ? 1.02 : 1,
      }}
      whileHover={isSelfDragging ? undefined : { y: -2 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
      className={cn(isSelfDragging && "z-50")}
    >
      <Card
        className={cn(
          "border-border/60 bg-card/90 shadow-sm transition-colors hover:border-accent/30",
          isSelfDragging && "border-accent/50 ring-2 ring-accent/20",
        )}
      >
        <CardContent className="space-y-2.5 p-3">
          <div className="flex items-start gap-2">
            <button
              type="button"
              className="mt-0.5 cursor-grab touch-none text-muted-foreground/60 hover:text-muted-foreground active:cursor-grabbing"
              aria-label="Drag task"
              {...listeners}
              {...attributes}
            >
              <GripVertical className="size-3.5" />
            </button>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-start gap-2">
                {task.completed ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                ) : (
                  <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" />
                )}
                <p className="line-clamp-2 text-sm font-medium leading-snug">{task.title}</p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <PriorityBadge priority={task.priority} />
                {dueDate ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <CalendarDays className="size-3" />
                    {dueDate}
                  </span>
                ) : null}
              </div>

              <p className="text-[11px] text-muted-foreground">{task.ownerUsername}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
