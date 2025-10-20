// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  const validateToken = (token) => {
    try {
      const { exp } = jwtDecode(token);
      return exp > Date.now() / 1000;
    } catch (err) {
      console.error("Invalid token:", err);
      return false;
    }
  };

  const getUser = async (user_id) => {
    try {
      const response = await fetch(`${API_URL}/auth/user`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id }),
      });

      if (!response.ok) {
        throw new Error("User not found");
      }

      const userData = await response.json();
      setUser(userData);
    } catch (error) {
      console.error(error);
      alert("Unable to fetch user. Please login again.");
      logout();
      navigate("/");
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken && validateToken(storedToken)) {
      const decoded = jwtDecode(storedToken);
      setToken(storedToken);
      setIsLoggedIn(true);
      getUser(decoded.id);
    } else {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      navigate("/");
    }
  }, []);

  const login = (accessToken, userData) => {
    localStorage.setItem("token", accessToken);
    setToken(accessToken);
    setUser(userData);
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        user,
        token,
        login,
        logout,
        validateToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
