import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Importar useNavigate
import api from '../services/api'; // Importar nuestra api

const Login = () => {
  const navigate = useNavigate(); // Hook para redirigir
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState(''); // Estado para errores

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Limpiar errores previos
    
    // Llamada al Backend
    api.post('/auth/login', formData)
      .then((response) => {
        // 1. Guardar el token en el navegador
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user)); // Opcional: guardar datos del usuario
        
        // 2. Redirigir al Lobby
        console.log('Login exitoso:', response.data);
        navigate('/lobby');
      })
      .catch((err) => {
        // Manejar errores
        console.error('Error de login:', err);
        if (err.response) {
          setError(err.response.data.message); // Mensaje del servidor (ej: "Contraseña incorrecta")
        } else {
          setError('Error al conectar con el servidor');
        }
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1a1a]">
      <div className="bg-[#2a2a2a] p-8 rounded-lg shadow-xl w-full max-w-md border border-gray-700">
        
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          ♟️ Iniciar Sesión
        </h2>

        {/* Mostrar mensaje de error si existe */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
           {/* ... (LOS INPUTS SON IGUALES QUE ANTES) ... */}
           <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} 
                   className="w-full p-3 bg-[#1a1a1a] border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500 transition-colors" required />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">Contraseña</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} 
                   className="w-full p-3 bg-[#1a1a1a] border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500 transition-colors" required />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors duration-200">
            Entrar al Juego
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="text-blue-400 hover:text-blue-300">Regístrate aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;