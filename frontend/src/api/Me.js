import { apiClient } from "./ApiClient";

const meApi = async () => {
  const response = await apiClient.get("/api/v1/user/me", {
    headers: {
      token: localStorage.getItem("token"),
    },
  });

  return response.data;
};

export const updateProfileApi = async (formData) => {
  const response = await apiClient.patch("/api/v1/user/updateprofile", formData, {
    headers: {
      token: localStorage.getItem("token"),
    },
  });

  return response.data;
};

export default meApi;