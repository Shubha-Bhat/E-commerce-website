import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("auth") === "true";
  });

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem("auth", "true");
  };
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem("auth", "false");
  };

  useEffect(() => {
    // sync across tabs
    const onStorage = (e) => {
      if (e.key === "auth") setIsAuthenticated(e.newValue === "true");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return <AuthContext.Provider value={{ isAuthenticated, login, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
