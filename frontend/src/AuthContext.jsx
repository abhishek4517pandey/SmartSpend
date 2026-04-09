import React, { createContext, useEffect, useState } from "react";
import api from "./api/axios";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const loadUser = async () => {
    try {
      const token = localStorage.getItem("smartspend-token");
      if (!token) return;
      const res = await api.get("/auth/me");
      setUser(res.data);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const login = (token, userInfo) => {
    localStorage.setItem("smartspend-token", token);
    setUser(userInfo);
  };

  const logout = () => {
    localStorage.removeItem("smartspend-token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};