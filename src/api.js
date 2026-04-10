import axios from "axios";

const apiUrl = process.env.REACT_APP_API_URL;

// Create an instance
const api = axios.create({
  baseURL: apiUrl,
  // "http://localhost:8080", // replace with your API URL
  timeout: 10000,
});

// Request interceptor to add authentication header
api.interceptors.request.use(
  (config) => {
    let token = localStorage.getItem("token"); // or from Redux / Zustand etc.
    // token='deenu';
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor (optional, e.g. for handling errors globally)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Handle unauthorized (e.g. redirect to login)
      console.error("Unauthorized! Redirecting to login...");
            localStorage.removeItem("token"); // remove token

      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
