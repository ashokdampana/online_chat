import React, { useEffect, useState } from 'react'
import { useAuthContext } from '../contexts/AuthContext'
import { Link } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
  const { user } = useAuthContext();
  const [homeMsg, setHomeMsg] = useState("");

  useEffect(() => {
    async function fetchHome() {
      const res = await api.get("/api")
      const { message } = res.data
      console.log(message);
      setHomeMsg(message);
    }
    fetchHome();
  }, []);

  return (
    <div>
        <h1>Welcome {user.username}</h1>
        <p>message from server api : {homeMsg}</p>
        <p>Go to <Link to='/chat'>Chat page</Link></p>
    </div>
  )
}

export default Home
