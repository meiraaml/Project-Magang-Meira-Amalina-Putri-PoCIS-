import axios from "axios";

// Base URL sesuai yang kamu kasih
const api = axios.create({
  baseURL: "http://192.168.0.240/kipsinglewindow/server/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fungsi login
export const login = (username, password) => {
  return api.post("/users", {
    username: username,
    password: password,
  });
};

export default api;
