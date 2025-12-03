import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Creamos una instancia de Axios con la configuración base
const api = axios.create({
    baseURL: API_URL, // La dirección de tu Backend
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor: Antes de cada petición, si tenemos token, lo pegamos
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['x-auth-token'] = token;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;