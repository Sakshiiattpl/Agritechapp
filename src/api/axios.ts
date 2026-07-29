import axios from "axios";

import ENV from "@/config/env";

const api = axios.create({
  baseURL: ENV.API_BASE_URL,

  timeout: ENV.TIMEOUT,

  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(config => {
  return config;
});

api.interceptors.response.use(
  response => response,

  error => Promise.reject(error)
);

export default api;