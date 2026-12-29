import { apiClient } from "./ApiClient";
import { getToken } from "../utils/Token";

export const projectApi = async () => {
  const response = await apiClient.get(`/api/v1/project/`, {
    headers: {
      token: getToken(),
    },
  });

  return response.data.projects;
};

export const createProject = async (formData) => {
  const response = await apiClient.post(
    "/api/v1/project/",
    {
      title: formData.title,
      description: formData.description,
      status: formData.status,
      color: formData.color,
      fav: formData.fav,
    },
    {
      headers: {
        token: getToken(),
      },
    },
  );

  return response.data;
};

export const completeProjectApi = async () => {
  const complete = await apiClient.get(`/api/v1/project/complete`, {
    headers: {
      token: getToken(),
    },
  });

  return complete.data.complete;
};

export const isFavorite = async (projectId, fav) => {
  const favorite = await apiClient.patch(
    `/api/v1/project/${projectId}/favorite`,
    {
      fav: fav,
    },
    {
      headers: { token: getToken() },
    },
  );

  return favorite.data;
};

export const deleteProjectApi = async (projectId) => {
  const deleteProject = await apiClient.delete(`/api/v1/project/${projectId}`, {
    headers: { token: getToken() },
  });

  return deleteProject;
};

export const editProjectApi = async (projectId, formData) => {
  const editProject = await apiClient.put(
    `/api/v1/project/${projectId}`,
    {
      title: formData.title,
      description: formData.description,
      status: formData.status,
      color: formData.color,
    },
    {
      headers: { token: getToken() },
    },
  );

  return editProject.data.project;
};
