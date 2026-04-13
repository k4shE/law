import axios from "axios";
import { getBasePath } from "./base-path";

const apiClient = axios.create({
  baseURL: getBasePath(),
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      window.location.href = "/logged-out";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
