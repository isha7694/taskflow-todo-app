import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ─── Interceptors ──────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.errors?.[0]?.msg ||
      "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

// ─── Todo API Calls ────────────────────────────────────────
export const todoAPI = {
  // Get all todos (with optional query params)
  getAll: (params = {}) => api.get("/todos", { params }),

  // Get single todo
  getById: (id) => api.get(`/todos/${id}`),

  // Create todo
  create: (data) => api.post("/todos", data),

  // Update todo (full update)
  update: (id, data) => api.put(`/todos/${id}`, data),

  // Update status only
  updateStatus: (id, status) => api.patch(`/todos/${id}/status`, { status }),

  // Delete todo
  delete: (id) => api.delete(`/todos/${id}`),

  // Get stats
  getStats: () => api.get("/todos/stats"),
};

export default api;
