import React, { useState } from 'react'
import { toast } from 'react-toastify'
import api from '../services/api'
import { useNavigate, Link } from 'react-router-dom'
import '../styles/auth.css'

const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        
        if (username.length < 6) {
            toast.error("Username must be at least 6 characters");
            return;
        }
        
        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        setLoading(true);
        try {
            const res = await api.post("/api/auth/register", { username, email, password });
            const { message } = res.data
            toast.success(message || "Registration successful! Please login.");
            navigate('/login');
        } catch (error) {
            setPassword("")
            toast.error(error.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>Create Account</h1>
                    <p>Join our chat community</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            placeholder='Choose a username'
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <small>Minimum 6 characters</small>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            placeholder='Enter your email'
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder='Create a strong password'
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <small>Minimum 6 characters</small>
                    </div>

                    <button type='submit' disabled={loading}>
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Already have an account? <Link to='/login'>Login here</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Register
