"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

import { Tile } from "@/features/dashboard/components/tile";
import {
  formatProjectDate,
  getTaskProgress,
  parseProjectDate,
} from "@/features/projects/lib/project-utils";
import { formatEnumLabel } from "@/shared/api/enums";
import { getApiErrorMessage } from "@/shared/api/errors";
import {
  useProjectTaskMutations,
  useProjectTasks,
} from "@/shared/api/hooks/use-projects";
import type { Project, ProjectTask } from "@/shared/api/types";
import { LoadingSpinner } from "@/shared/components/loading-spinner";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

const DAY_MONTH = { month: "short", day: "numeric" } as const;
const MAX_STEPS = 6;

interface FocusTileProps {
  project?: Project;
  isLoading: boolean;
  error: unknown;
  className?: string;
}

export function FocusTile({ project, isLoading, error, className }: FocusTileProps) {
  const tasks = useProjectTasks(project?.id ?? "");
  const progress = getTaskProgress(tasks.data ?? []);
  const due = formatProjectDate(project?.dueDate, DAY_MONTH);

  return (
    <section
      className={cn(
        "bg-primary text-primary-foreground relative flex min-h-72 min-w-0 flex-col overflow-hidden rounded-3xl p-6 sm:p-7",
        className,
      )}
    >
      <div
        className="bg-primary-foreground/8 absolute -top-16 -right-16 size-56 rounded-full"
        aria-hidden="true"
      />
      <h2 className="eyebrow relative">Today&apos;s focus</h2>

      {isLoading ? (
        <LoadingSpinner className="m-auto" />
      ) : error ? (
        <p className="relative mt-4 text-sm">{getApiErrorMessage(error)}</p>
      ) : (
        <>
          <p className="font-heading relative mt-3 line-clamp-3 text-3xl leading-tight font-semibold text-balance">
            {project?.title ?? "Nothing in progress"}
          </p>
          <p className="relative mt-3 line-clamp-3 max-w-prose text-sm leading-relaxed">
            {project
              ? project.description
              : "Move a project to Planning or In Progress and it will show up here."}
          </p>

          <div className="relative mt-auto pt-6">
            {project ? (
              <p className="mb-2 flex flex-wrap gap-x-3 text-sm font-medium">
                <span>{formatEnumLabel(project.priority)} priority</span>
                {due ? <span>Due {due}</span> : null}
                {tasks.data?.length ? <span>{progress}% done</span> : null}
              </p>
            ) : null}
            {tasks.data?.length ? (
              <div className="bg-primary-foreground/25 mb-5 h-1.5 overflow-hidden rounded-full">
                <div
                  className="bg-primary-foreground h-full rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            ) : null}
            <Link
              href={project ? ROUTES.projects.detail(project.id) : ROUTES.projects.root}
              className="bg-primary-foreground text-primary focus-visible:ring-primary-foreground/50 mt-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold outline-none hover:opacity-90 focus-visible:ring-3"
            >
              {project ? "Open project" : "See all projects"}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export function NextStepsTile({
  project,
  isLoading,
  className,
}: Omit<FocusTileProps, "error">) {
  const tasks = useProjectTasks(project?.id ?? "");
  const { update } = useProjectTaskMutations(project?.id ?? "");

  const ordered = [...(tasks.data ?? [])].sort(
    (a, b) => Number(a.completed) - Number(b.completed) || a.position - b.position,
  );
  const openCount = ordered.filter((task) => !task.completed).length;

  const toggle = (task: ProjectTask) =>
    update.mutate(
      {
        taskId: task.id,
        body: { completed: !task.completed, status: task.completed ? "TODO" : "DONE" },
      },
      { onError: (error) => toast.error(getApiErrorMessage(error)) },
    );

  return (
    <Tile
      label="Next steps"
      href={project ? ROUTES.projects.detail(project.id) : undefined}
      isLoading={isLoading || tasks.isLoading}
      error={tasks.error}
      emptyText={
        !project
          ? "Steps from your focus project will appear here."
          : ordered.length === 0 && "No tasks on this project yet."
      }
      className={className}
    >
      <p className="font-heading mb-3 text-2xl font-semibold">
        {openCount === 0 ? "All done" : `${openCount} to go`}
      </p>
      <ul className="-mx-2">
        {ordered.slice(0, MAX_STEPS).map((task) => (
          <li key={task.id}>
            <button
              type="button"
              role="checkbox"
              aria-checked={task.completed}
              disabled={update.isPending}
              onClick={() => toggle(task)}
              className="hover:bg-muted focus-visible:ring-ring flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left text-sm outline-none focus-visible:ring-2"
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                  task.completed
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted-foreground/60",
                )}
              >
                {task.completed ? <Check className="size-3" strokeWidth={3} /> : null}
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 truncate",
                  task.completed && "text-muted-foreground line-through",
                )}
              >
                {task.title}
              </span>
              {task.dueDate && !task.completed ? (
                <span className="text-muted-foreground shrink-0 text-xs">
                  {formatProjectDate(task.dueDate, DAY_MONTH)}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
      {ordered.length > MAX_STEPS ? (
        <p className="text-muted-foreground mt-2 text-xs">
          {ordered.length - MAX_STEPS} more on the project
        </p>
      ) : null}
    </Tile>
  );
}

interface DueDatesTileProps {
  projects: Project[];
  isLoading: boolean;
  error: unknown;
  className?: string;
}

export function DueDatesTile({
  projects,
  isLoading,
  error,
  className,
}: DueDatesTileProps) {
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const upcoming = projects
    .flatMap((project) => {
      const due = parseProjectDate(project.dueDate);
      const isOpen = project.status !== "COMPLETED" && project.status !== "ARCHIVED";
      return due && isOpen ? [{ project, due }] : [];
    })
    .sort((a, b) => a.due.getTime() - b.due.getTime())
    .slice(0, 4);

  return (
    <Tile
      label="Project due dates"
      href={ROUTES.projects.root}
      isLoading={isLoading}
      error={error}
      emptyText={upcoming.length === 0 && "No open projects have a due date."}
      className={className}
    >
      <ul className="space-y-3">
        {upcoming.map(({ project, due }) => {
          const isOverdue = due.getTime() < startOfToday;
          return (
            <li key={project.id}>
              <Link
                href={ROUTES.projects.detail(project.id)}
                className="hover:text-primary focus-visible:ring-ring flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2"
              >
                <span className="bg-muted flex w-12 shrink-0 flex-col items-center rounded-xl py-1.5">
                  <span className="text-muted-foreground text-[0.6875rem] font-medium">
                    {due.toLocaleDateString(undefined, { month: "short" })}
                  </span>
                  <span className="font-heading text-lg leading-none font-semibold">
                    {due.getDate()}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {project.title}
                  </span>
                  <span
                    className={cn(
                      "text-xs",
                      isOverdue ? "text-destructive" : "text-muted-foreground",
                    )}
                  >
                    {isOverdue ? "Overdue" : formatEnumLabel(project.status)}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Tile>
  );
}
