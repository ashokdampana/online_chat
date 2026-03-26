
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import api from '../services/api'
import { useNavigate, Link } from 'react-router-dom'

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await api.post("api/auth/register", { username, email, password });
            const { message } = res.data
            toast.success(message || "Register successful");
            navigate('/login');
        } catch (error) {
            setPassword("")
            toast.error(error.response?.data?.message || "Register failed");
        }
    }
    return (

      <div>
          <h2>Register form</h2>
          <form onSubmit={handleSubmit}>
              <input type="text" placeholder='Username'
                required value={username} onChange={(e) => setUsername(e.target.value)}
              />
              <input type="email" placeholder='Email'
                  required value={email} onChange={(e) => setEmail(e.target.value)}
              />
              <input type="password" placeholder='Password'
                  required value={password} onChange={(e) => setPassword(e.target.value)}
              />
              <button type='submit'>Register</button>
          </form>
          <p>Already an User ? <Link to='/login'>Login</Link></p>
      </div>
    )
}

export default Register
