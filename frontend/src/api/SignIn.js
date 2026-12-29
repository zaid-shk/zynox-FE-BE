import { apiClient } from "./ApiClient";

const signInApi = async ({ email, password }) => {
  const response = await apiClient.post("/api/v1/user/signin", {
    email,
    password,
  });

  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};

export default signInApi;