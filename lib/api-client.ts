import axios from "axios";
import { getBasePath } from "./base-path";

const apiClient = axios.create({
  baseURL: getBasePath(),
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const url = config.url ?? "";
    const isPublicAuth = url.startsWith("/auth/login") || url.startsWith("/auth/register") || url.startsWith("/auth/refresh");
    if (!isPublicAuth) {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const url: string = error.config?.url ?? "";
    const isAuthEndpoint = url.startsWith("/auth/");
    if (error.response?.status === 401 && !isAuthEndpoint && typeof window !== "undefined") {
      window.location.href = "/logged-out";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
