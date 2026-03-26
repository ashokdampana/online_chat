/* eslint-disable react-refresh/only-export-components */

import { createContext, useState, useContext, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import socket from "../services/socketClient";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem("token") || null);

  const loginUser = useCallback((userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", userToken);

    // Update socket auth and connect
    socket.auth = { token: userToken };
    if (!socket.connected) socket.connect();
  }, []);

  const logoutUser = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    if (socket.connected) socket.disconnect();
    navigate("/login");
  }, [navigate]);

  // Memoized context value
  const value = useMemo(
    () => ({ user, token, loginUser, logoutUser }),
    [user, token, loginUser, logoutUser]
  );
  return (
      <AuthContext.Provider value={value}>
        {children}
      </AuthContext.Provider>
    )
};

export const useAuthContext = () => useContext(AuthContext);