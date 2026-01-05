import axios from "axios";

// Create a central axios instance with baseURL and interceptors
const baseURL =
  (import.meta.env.VITE_APP_API_URL as string) || "http://localhost:8081";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Authorization header from sessionStorage token if exists
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers["Authorization"] = token?.startsWith("Bearer ")
      ? token
      : `Bearer ${token}`;
  }
  return config;
});

// // Response interceptor to handle errors and authentication
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Handle 401 Unauthorized - redirect to login
//     if (error?.response?.status === 401) {
//       console.error("Sessão expirada ou não autenticado");
//       sessionStorage.removeItem("token");
//       sessionStorage.removeItem("user");
//       window.location.href = "/login";
//     }

//     console.error(
//       "API error:",
//       error?.response?.status,
//       error?.response?.data || error.message
//     );
//     return Promise.reject(error);
//   }
// );

export default api;
