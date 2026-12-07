import axios from "axios";
import { refreshUrl } from "../constants/constants";

console.log("axiosSetup loaded");

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    if (original?.url?.includes("/login")) return Promise.reject(error);

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = localStorage.getItem("refresh");

      if (!refresh) {
        window.location.href = "/login";
        return Promise.reject(error);
      }

      try {
        // plain axios.post, so interceptor loop aagaadhu
        const res = await axios.post(refreshUrl, { refresh });
        const newAccess = res.data.access;

        localStorage.setItem("access", newAccess);
        axios.defaults.headers.common.Authorization = `Bearer ${newAccess}`;
        if (res.data.refresh) {
          localStorage.setItem("refresh", res.data.refresh); // rotate on na
        }

        original.headers.Authorization = `Bearer ${newAccess}`;
        return axios(original); // failed request-a thirumba anuppu
      } catch (refreshError) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        delete axios.defaults.headers.common.Authorization;
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
