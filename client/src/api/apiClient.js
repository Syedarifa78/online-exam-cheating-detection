// client/src/api/apiClient.js

import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:5001", // ✅ backend port (CONFIRMED)
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 10000
});

/**
 * Attach auth token (if present)
 * SAFE: does nothing if token is missing
 */
apiClient.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.warn("Token access failed");
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Global response error handler
 * IMPORTANT: does NOT swallow backend responses
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        "API ERROR:",
        error.response.status,
        error.response.data
      );
    } else {
      console.error("API CONNECTION ERROR:", error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
