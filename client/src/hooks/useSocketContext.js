
import { useContext } from "react";
import { SocketContext } from "../contexts/SocketContext";


const useSocketContext = () => useContext(SocketContext)

export default useSocketContext;
