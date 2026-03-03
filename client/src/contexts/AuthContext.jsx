import { createContext, useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        JSON.parse(localStorage.getItem('user')) || null
    });

    const register = async (userData) => {
        const res = await api.post('/auth/register', userData);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        localStorage.setItem('token', res.data.token);
        navigate('/');
    }

    const login = async (userData) => {
        const res = await api.post('/auth/login', userData);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        localStorage.setItem('token', res.data.token);
        navigate('/');
    }

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
        navigate('/login');
    }
    const fetchUser = async () => {
        const res = await api.get('/auth/me');
        setUser(res.data.user);
    }
    useEffect(() => {
        if ( !user) {
            fetchUser();
        }
    }, [ user]);

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
