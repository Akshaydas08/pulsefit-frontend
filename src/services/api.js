import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL;
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getActivities = () => api.get("/activities");
export const addActivity = (activity) => api.post("/activities/track", activity);
export const getActivity = (id) => api.get(`/activities/${id}`);
export const getActivityDetail = (id) => api.get(`/recommendations/activity/${id}`);
export const getUserRecommendations = () => api.get("/recommendations/me");
export const getMyProfile = () => api.get("/users/me");
export const registerMyProfile = (profile) => api.post("/users/register", profile);
export default api;
