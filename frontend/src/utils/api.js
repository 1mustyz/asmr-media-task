import axios from "axios";

// Configure axios
const api = axios.create({
  baseURL: "http://localhost:8000",
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// API functions
export const authAPI = {
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },
};

export const clientAPI = {
  getInfo: async () => {
    const response = await api.get("/client/info");
    return response.data;
  },
  downloadReport: async () => {
    const response = await api.get("/client/download-report", {
      responseType: "blob",
    });
    return response.data;
  },
};

export const adminAPI = {
  getClients: async () => {
    const response = await api.get("/admin/clients");
    return response.data;
  },
  updateStatus: async ({ client_id, new_status }) => {
    const response = await api.put("/admin/update-status", {
      client_id,
      new_status,
    });
    return response.data;
  },
};

export default api;
