
import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://localhost:3000/api',
    credentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});


api.interceptors.request.use((req) => {
    const token = JSON.parse(localStorage.getItem("token"));
    if ( !token) {
        window.location.href = '/login';
    }
    req.headers.Authorization = `Bearer ${token}`;
    return req;
});