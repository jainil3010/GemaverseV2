import axios, { InternalAxiosRequestConfig } from "axios";

const axiosInterceptor = axios.create({
  timeout: 50000,
  baseURL: "http://localhost:700",
  headers: {
    Accept: "application/json",
    "Access-Control-Allow-Origin": "*",
  },
});

axiosInterceptor.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    let token: string = "";

    if (typeof window !== "undefined") {
      token = localStorage.getItem("token") ?? "";
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);

export default axiosInterceptor;
