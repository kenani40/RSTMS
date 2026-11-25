import { createContext, useState, useEffect } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("rstx_token") || null,
  );
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const API_URL = "http://localhost:5000/api/auth";

  useEffect(() => {
    const initializeAuth = () => {
      const savedToken = localStorage.getItem("rstx_token");
      const savedUser = localStorage.getItem("rstx_user");
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
      }
      setAuthLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication sequence rejected");
      }
      localStorage.setItem("rstx_token", data.token);
      localStorage.setItem("rstx_user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setIsAuthenticated(true);
      return { success: true };
    } catch (err) {
      setAuthError(err.message);
      setIsAuthenticated(false);
      return { success: false, error: err.message };
    } finally {
      setAuthLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem("rstx_token");
    localStorage.removeItem("rstx_user");
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setAuthError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        authLoading,
        authError,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
