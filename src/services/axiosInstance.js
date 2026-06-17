import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://project100-backend-education-software.onrender.com/api/v1",
  withCredentials: true,
});

// Request Interceptor
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    console.log("INTERCEPTOR RUNNING");

    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        console.log("CALLING REFRESH API");

        const res = await axios.post(
          "https://project100-backend-education-software.onrender.com/api/v1/refresh/refresh",
          {},
          {
            withCredentials: true,
          },
        );
        console.log("COOKIES", res.cookies);
        console.log("REFRESH SUCCESS", res.data);

        const newToken = res.data.accessToken;

        localStorage.setItem("accessToken", newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.log("Refresh error");
        console.log("REFRESH FAILED", refreshError);
        console.log(refreshError.response?.data);

        localStorage.removeItem("accessToken");

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
