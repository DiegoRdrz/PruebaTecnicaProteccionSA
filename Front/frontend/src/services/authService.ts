// src/services/authService.ts
import { api } from "./api";

export interface User {
  username: string;
  role: "user" | "admin";
  token: string;
}

export const login = async (username: string, password: string): Promise<User> => {
  const { data } = await api.post("/auth/login", { username, password });
  localStorage.setItem("token", data.token); // Guardamos token
  localStorage.setItem("user", JSON.stringify(data)); // Guardamos usuario
  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
