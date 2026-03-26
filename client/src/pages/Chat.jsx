
import { useEffect } from 'react'
import { useSocket } from '../contexts/SocketContext';
import { useState } from 'react';


const Chat = () => {
  const [welcomeMsg, setWelcomeMsg] = useState('');
  const socket = useSocket();

  useEffect(() => {

    socket.on('welcome', (data) => {
      setWelcomeMsg(data);
      console.log('welcome message: ', data);
    })

  }, [socket]);

  return (
    <div>
      <h2>Chat page</h2>
      <p>mesage from socket server { welcomeMsg } </p>
    </div>
  )
}

export default Chat
