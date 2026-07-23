import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!localStorage.getItem("token")) {
        setLoading(false);
        return;
      }
      try {
        const response = await api.get("/users/profile");
        saveUser(response.data.data);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const saveUser = (newUser) => {
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
  };

  const login = (data) => {
    localStorage.setItem("token", data.token);
    saveUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, login, logout, saveUser }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

