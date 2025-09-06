import axios from "axios";

const axiosInstance = axios.create({
  validateStatus: (status) => status < 500,
});

//  Request Interceptor: Add token to headers
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");
  if (token && config.headers) {
    // config.headers['Authorization'] = `Bearer ${token}`;
    config.headers.set?.("Authorization", `Bearer ${token}`);
  }
  return config;
});

export default axiosInstance;
