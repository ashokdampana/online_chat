
import { useEffect, useState } from "react";
import { io } from "socket.io-client"

const socket = io("http://localhost:3000");

const Chat = () => {
    const [messageList, setMessageList] = useState([]);
    const [newMessage, setNewMessage] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        if (newMessage.trim() === "") return;

        socket.emit("from_client", newMessage);
        setNewMessage("");
    }

    useEffect(() => {
        socket.on("from_server", (message) => {
            setMessageList((prev) => [...prev, message]);
        });

        return () => {
            socket.off("from_server");
        };
    }, [])

  return (
    <div>
         <h2>Chat</h2>
        <p>Chat page content goes here.</p>
        <form onSubmit={handleSubmit}>
            <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} />
            <button type="submit">Send</button>
        </form>
        {messageList.map((message, index) => (
            <p key={index}>{message}</p>
        ))}
    </div>
  )
}

export default Chat;
