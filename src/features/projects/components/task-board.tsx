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

import { TaskCard } from "@/features/projects/components/task-card";
import { TaskColumn } from "@/features/projects/components/task-column";
import { TASK_STATUSES } from "@/features/projects/constants";
import { groupTasksByStatus } from "@/features/projects/lib/project-utils";
import {
  useProjectTaskMutations,
  useProjectTasks,
} from "@/shared/api/hooks/use-projects";
import type { ProjectTask, TaskStatus } from "@/shared/api/types";
import { cn } from "@/lib/utils";

interface TaskBoardProps {
  projectId: string;
}

export function TaskBoard({ projectId }: TaskBoardProps) {
  const { data: tasks = [] } = useProjectTasks(projectId);
  const { update } = useProjectTaskMutations(projectId);
  const [activeTask, setActiveTask] = useState<ProjectTask | null>(null);

  const grouped = useMemo(() => groupTasksByStatus(tasks, TASK_STATUSES), [tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const taskId = String(event.active.data.current?.taskId ?? "");
    const task = tasks.find((item) => item.id === taskId) ?? null;
    setActiveTask(task);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveTask(null);

    const taskId = String(event.active.data.current?.taskId ?? "");
    const overData = event.over?.data.current;

    if (!taskId || !overData) return;

    const nextStatus =
      overData.type === "task-column"
        ? (overData.status as TaskStatus)
        : overData.type === "task"
          ? (overData.status as TaskStatus)
          : null;

    if (!nextStatus) return;

    const current = tasks.find((task) => task.id === taskId);
    if (!current || current.status === nextStatus) return;

    await update.mutateAsync({
      taskId,
      body: {
        status: nextStatus,
        completed: nextStatus === "DONE",
      },
    });
  };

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
        {TASK_STATUSES.map((status) => (
          <TaskColumn key={status} status={status} tasks={grouped[status]} />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="w-[260px] rotate-1">
            <TaskCard task={activeTask} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
