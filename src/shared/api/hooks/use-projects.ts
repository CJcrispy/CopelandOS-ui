"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { projectsApi } from "@/shared/api/services/projects";
import { queryKeys } from "@/shared/api/query-keys";
import type {
  ListProjectsParams,
  ProjectCreateRequest,
  ProjectLabelCreateRequest,
  ProjectTaskCreateRequest,
  ProjectTaskUpdateRequest,
  ProjectUpdateRequest,
} from "@/shared/api/types";

export function useProjects(params: ListProjectsParams) {
  return useQuery({
    queryKey: queryKeys.projects.list(params),
    queryFn: () => projectsApi.list(params),
    enabled: true,
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: queryKeys.projects.detail(id),
    queryFn: () => projectsApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useProjectTasks(projectId: string) {
  return useQuery({
    queryKey: queryKeys.projects.tasks(projectId),
    queryFn: () => projectsApi.listTasks(projectId),
    enabled: Boolean(projectId),
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: ProjectCreateRequest) => projectsApi.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.all });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: ProjectUpdateRequest }) =>
      projectsApi.update(id, body),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.projects.all });
    },
  });
}

export function useProjectTaskMutations(projectId: string) {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.projects.tasks(projectId) });
    queryClient.invalidateQueries({ queryKey: queryKeys.projects.detail(projectId) });
  };

  return {
    create: useMutation({
      mutationFn: (body: ProjectTaskCreateRequest) =>
        projectsApi.createTask(projectId, body),
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: ({
        taskId,
        body,
      }: {
        taskId: string;
        body: ProjectTaskUpdateRequest;
      }) => projectsApi.updateTask(projectId, taskId, body),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (taskId: string) => projectsApi.removeTask(projectId, taskId),
      onSuccess: invalidate,
    }),
  };
}

export function useProjectLabelMutations(projectId: string) {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.projects.detail(projectId) });
    queryClient.invalidateQueries({ queryKey: queryKeys.projects.all });
  };

  return {
    add: useMutation({
      mutationFn: (body: ProjectLabelCreateRequest) =>
        projectsApi.addLabel(projectId, body),
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (labelId: string) => projectsApi.removeLabel(projectId, labelId),
      onSuccess: invalidate,
    }),
  };
}
