import { createContext, useEffect, useState } from "react";
import api from "../api/axios";
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem("foodies_token");
    if (!token) { setLoading(false); return; }
    api.get("/auth/me").then(res => setUser(res.data.user)).catch(() => localStorage.removeItem("foodies_token")).finally(() => setLoading(false));
  }, []);
  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    localStorage.setItem("foodies_token", data.token); setUser(data.user); return data.user;
  };
  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("foodies_token", data.token); setUser(data.user); return data.user;
  };
  const logout = async () => {
    try { await api.post("/auth/logout"); } finally { localStorage.removeItem("foodies_token"); setUser(null); }
  };
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
