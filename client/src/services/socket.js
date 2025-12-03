import io from 'socket.io-client'; // <--- ¡ESTA LÍNEA ES VITAL!

// Determinamos la URL: Si hay variable de entorno (Prod) la usamos, si no, localhost.
const SOCKET_URL = import.meta.env.VITE_API_URL 
    ? import.meta.env.VITE_API_URL.replace('/api', '') 
    : 'http://localhost:3000';

const socket = io(SOCKET_URL);

export default socket;