import type {
  ListProjectsParams,
  Project,
  ProjectCategory,
  ProjectPriority,
  ProjectStatus,
  ProjectTask,
} from "@/shared/api/types";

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
