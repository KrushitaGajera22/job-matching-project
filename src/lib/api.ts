import axios from "axios";
import { queryClient } from "./queryClient";
import { clearAuth, getToken } from "../utils/storage";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url ?? "";

    const isAuthEndpoint =
      url.includes("/login") ||
      url.includes("/forgot-password") ||
      url.includes("/reset-password");

    if ((status === 401 || status === 403) && !isAuthEndpoint) {
      api.interceptors.response.use(
        (response) => response,

        (error) => {
          const status = error.response?.status;

          if (status === 401 || status === 403) {
            clearAuth();

            queryClient.clear();

            // Prevent redirect loop
            if (window.location.pathname !== "/login") {
              window.location.href = "/login";
            }
          }

          return Promise.reject(error);
        },
      );
      clearAuth();
      queryClient.clear();

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);

export default api;
