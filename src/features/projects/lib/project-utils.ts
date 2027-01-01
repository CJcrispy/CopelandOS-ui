import type {
  ListProjectsParams,
  Project,
  ProjectCategory,
  ProjectPriority,
  ProjectStatus,
  ProjectTask,
} from "@/shared/api/types";

const PRIORITY_RANK: Record<ProjectPriority, number> = {
  CRITICAL: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

/** Parses a date-only API value ("2026-12-18") as a local day, not UTC midnight. */
export function parseProjectDate(value?: string | null) {
  if (!value) return null;
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatProjectDate(
  value?: string | null,
  options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  },
) {
  return parseProjectDate(value)?.toLocaleDateString(undefined, options) ?? null;
}

/** The project to put in front of the user: in progress first, then priority, then due date. */
export function pickFocusProject(projects: Project[]): Project | undefined {
  return projects
    .filter(
      (project) => project.status === "IN_PROGRESS" || project.status === "PLANNING",
    )
    .sort(
      (a, b) =>
        Number(a.status !== "IN_PROGRESS") - Number(b.status !== "IN_PROGRESS") ||
        PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] ||
        (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"),
    )[0];
}

export function getTaskProgress(tasks: ProjectTask[]) {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter((task) => task.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

export function groupProjectsByStatus(
  projects: Project[],
  statuses: Project["status"][],
) {
  return statuses.reduce(
    (acc, status) => {
      acc[status] = projects.filter((project) => project.status === status);
      return acc;
    },
    {} as Record<Project["status"], Project[]>,
  );
}

export function groupTasksByStatus(
  tasks: ProjectTask[],
  statuses: ProjectTask["status"][],
) {
  return statuses.reduce(
    (acc, status) => {
      acc[status] = tasks.filter((task) => task.status === status);
      return acc;
    },
    {} as Record<ProjectTask["status"], ProjectTask[]>,
  );
}

export type ProjectFiltersState = {
  status: ProjectStatus | "all";
  category: ProjectCategory | "all";
  priority: ProjectPriority | "all";
  favoritesOnly: boolean;
  ownerId: string | "all";
};

export const DEFAULT_PROJECT_FILTERS: ProjectFiltersState = {
  status: "all",
  category: "all",
  priority: "all",
  favoritesOnly: false,
  ownerId: "all",
};

export function buildProjectListParams(
  search: string,
  filters: ProjectFiltersState,
  page = 0,
  size = 100,
): ListProjectsParams {
  return {
    page,
    size,
    sort: ["createdAt,desc"],
    title: search.trim() || undefined,
    status: filters.status === "all" ? undefined : filters.status,
    category: filters.category === "all" ? undefined : filters.category,
    priority: filters.priority === "all" ? undefined : filters.priority,
    favorite: filters.favoritesOnly ? true : undefined,
    ownerId: filters.ownerId === "all" ? undefined : filters.ownerId,
  };
}
