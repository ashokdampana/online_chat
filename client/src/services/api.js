
import axios from "axios";
import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
      const message = error.response?.data?.message || error?.message || "An error occurred";
      const status = error.response?.status || error.response?.data?.statusCode || 500;

      toast.error(`${message} (Status: ${status})`);
      if (error.response && status === 401) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
);

export default api;
