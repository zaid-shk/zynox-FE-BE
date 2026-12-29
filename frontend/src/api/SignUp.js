import { apiClient } from "./ApiClient";

const signUpApi = async ({ name, username, email, password }) => {
  const response = await apiClient.post("/api/v1/user/signup", {
    name,
    username,
    email,
    password,
  });

  return response.data;
};

export default signUpApi;