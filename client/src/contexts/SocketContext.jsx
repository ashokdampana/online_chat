/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect } from "react";
import socket from "../services/socketClient";
import { useAuthContext } from "./AuthContext";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { token } = useAuthContext();

  useEffect(() => {
    if (!token) return;

    socket.auth = { token };
    if (!socket.connected) socket.connect();

    socket.on("connect", () => console.log("Socket connected:", socket.id));
    socket.on("disconnect", () => console.log("Socket disconnected"));

    return () => {
      // Only disconnect on unmount
      if (socket.connected) socket.disconnect();
    };
  }, [token]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);