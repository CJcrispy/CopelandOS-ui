import { apiRequest } from "@/shared/api/client";
import type {
  ListProjectsParams,
  PageResponse,
  Project,
  ProjectCreateRequest,
  ProjectLabel,
  ProjectLabelCreateRequest,
  ProjectTask,
  ProjectTaskCreateRequest,
  ProjectTaskUpdateRequest,
  ProjectUpdateRequest,
} from "@/shared/api/types";

export const projectsApi = {
  list(params?: ListProjectsParams) {
    return apiRequest<PageResponse<Project>>({
      method: "GET",
      url: "/projects",
      params,
    });
  },

  getById(id: string) {
    return apiRequest<Project>({
      method: "GET",
      url: `/projects/${id}`,
    });
  },

  create(body: ProjectCreateRequest) {
    return apiRequest<Project>({
      method: "POST",
      url: "/projects",
      data: body,
    });
  },

  update(id: string, body: ProjectUpdateRequest) {
    return apiRequest<Project>({
      method: "PATCH",
      url: `/projects/${id}`,
      data: body,
    });
  },

  remove(id: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/projects/${id}`,
    });
  },

  listTasks(projectId: string) {
    return apiRequest<ProjectTask[]>({
      method: "GET",
      url: `/projects/${projectId}/tasks`,
    });
  },

  createTask(projectId: string, body: ProjectTaskCreateRequest) {
    return apiRequest<ProjectTask>({
      method: "POST",
      url: `/projects/${projectId}/tasks`,
      data: body,
    });
  },

  updateTask(projectId: string, taskId: string, body: ProjectTaskUpdateRequest) {
    return apiRequest<ProjectTask>({
      method: "PATCH",
      url: `/projects/${projectId}/tasks/${taskId}`,
      data: body,
    });
  },

  removeTask(projectId: string, taskId: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/projects/${projectId}/tasks/${taskId}`,
    });
  },

  addLabel(projectId: string, body: ProjectLabelCreateRequest) {
    return apiRequest<ProjectLabel>({
      method: "POST",
      url: `/projects/${projectId}/labels`,
      data: body,
    });
  },

  removeLabel(projectId: string, labelId: string) {
    return apiRequest<void>({
      method: "DELETE",
      url: `/projects/${projectId}/labels/${labelId}`,
    });
  },
};
