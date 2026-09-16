import { apiClient } from "./ApiClient";
import { token } from "../utils/Token";

export const createTaskApi = async (formData) => {
  const createTask = apiClient.post(
    `/api/v1/task/${formData.projects}`,
    {
      title: formData.title,
      description: formData.description,
      priority: formData.priority,
      status: formData.status,
      duedate: formData.duedate,
    },
    { headers: { token } },
  );

  return createTask;
};
export const taskApi = async () => {
  const response = await apiClient.get(`/api/v1/task/`, {
    headers: {
      token,
    },
  });

  console.log(response.data.tasks);
  return response.data.tasks;
};

export const activeTasksApi = async () => {
  const avtiveTasks = await apiClient.get(`/api/v1/task/activetasks`, {
    headers: {
      token,
    },
  });

  // console.log(response.data);
  return avtiveTasks.data;
};

export const editTaskApi = async (taskId, formData) => {
  const editTask = await apiClient.post(
    `/api/v1/task/edit/${taskId}`,
    formData,
    { headers: { token } },
  );
  console.log(editTask.data);

  return editTask.data;
};

export const deleteTaskApi = async (taskId) => {
  const deleteTask = apiClient.delete(`/api/v1/task/${taskId}`, {
    headers: { token },
  });

  console.log(deleteTask);
  return deleteTask;
};

export const completeTaskApi = async (taskId, newStatus) => {
  const completeTask = apiClient.patch(
    `/api/v1/task/${taskId}/complete`,
    {
      status: newStatus,
    },
    { headers: { token } },
  );
  return completeTask;
};
// export default taskApi;
