
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import api from '../services/api'
import { useAuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { loginUser } = useAuthContext();
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await api.post("/api/auth/login", { email, password });
            const { user, token, message } = res.data;
            loginUser(user, token);
            toast.success(message || "Login successful");
            navigate('/');
        } catch (error) {
            setPassword("")
            toast.error(error.response?.data?.message || "Login failed");
        }
    }
    return (
    <div>
        <h2>Login form</h2>
        <form onSubmit={handleSubmit}>
            <input type="email" placeholder='Email' name="email" 
                required value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <input type="password" placeholder='Password' name="password" 
                required value={password} onChange={(e) => setPassword(e.target.value)}
            />
            <button type='submit'>Login</button>
        </form>
    </div>
    )
}

export default Login
