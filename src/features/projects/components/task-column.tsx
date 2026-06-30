"use client";

import { useDroppable } from "@dnd-kit/core";

import { Badge } from "@/components/ui/badge";
import { TaskCard } from "@/features/projects/components/task-card";
import { formatEnumLabel } from "@/shared/api/enums";
import type { ProjectTask, TaskStatus } from "@/shared/api/types";
import { cn } from "@/lib/utils";

interface TaskColumnProps {
  status: TaskStatus;
  tasks: ProjectTask[];
}

export function TaskColumn({ status, tasks }: TaskColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `task-column-${status}`,
    data: { type: "task-column", status },
  });

  return (
    <div
      className={cn(
        "flex w-full min-w-[220px] flex-col rounded-xl border border-border/50 bg-muted/20 md:min-w-[240px]",
        isOver && "border-accent/40 bg-accent/5",
      )}
    >
      <div className="flex items-center justify-between border-b border-border/40 px-3 py-2.5">
        <h3 className="text-sm font-semibold tracking-tight">{formatEnumLabel(status)}</h3>
        <Badge variant="secondary" className="h-5 min-w-5 justify-center px-1.5 text-[11px]">
          {tasks.length}
        </Badge>
      </div>

      <div ref={setNodeRef} className="flex min-h-[140px] flex-1 flex-col gap-2 p-2.5">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/40 p-3 text-center text-xs text-muted-foreground">
            Drop tasks here
          </div>
        ) : null}
      </div>
    </div>
  );
}
