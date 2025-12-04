import axios from "axios";
import { QueryClient } from "@tanstack/react-query";

export const client = axios.create({
  baseURL: "https://www.meraab.org/api",
  timeout: 10000,
});

// // ===== Request Interceptor =====
// axiosClient.interceptors.request.use(
//   (config) => {
//     // Add auth token if needed
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ===== Response Interceptor =====
// axiosClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Global error handling
//     if (error.response?.status === 401) {
//       console.warn("Unauthorized — logging out");
//       // Optionally redirect to login
//     }
//     return Promise.reject(error);
//   }
// );

export const queryClient = new QueryClient();
