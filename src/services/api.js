import axios from "axios";

const API = axios.create({
  baseURL: "https://taskflow-backend-production-3507.up.railway.app/api",
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});

export default API;
