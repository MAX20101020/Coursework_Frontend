import { useState, useMemo } from "react";
import { apiPost } from "../api/api";
import { isAdminToken, isClientToken } from "../utils/auth";
import type { AuthState, LoginResponse, RegisterResponse } from "../types";

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>({
    token: localStorage.getItem("token"),
    username: localStorage.getItem("username"),
  });

  const isAdmin = useMemo(() => isAdminToken(auth.token), [auth.token]);
  const isClient = useMemo(() => isClientToken(auth.token), [auth.token]);

  async function login(username: string, password: string) {
    const res = await apiPost<LoginResponse>("Auth/login", {
      Username: username.trim(),
      Password: password,
    });
    const token = res.Token || res.token || res.accessToken || res.jwt || null;
    if (!token) throw new Error("Токен не отримано");

    localStorage.setItem("token", token);
    localStorage.setItem("username", username.trim());
    setAuth({ token, username: username.trim() });
  }

  async function register(email: string, password: string) {
    await apiPost<RegisterResponse>("Auth/register", {
      Email: email.trim(),
      Password: password,
      Roles: ["Customer"],
    });
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setAuth({ token: null, username: null });
  }

  return { auth, isAdmin, isClient, login, register, logout };
}