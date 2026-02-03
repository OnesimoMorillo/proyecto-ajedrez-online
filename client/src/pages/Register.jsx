import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Llamamos al endpoint de registro
    api.post('/auth/register', formData)
      .then((response) => {
        // Al registrarse, el backend ya nos devuelve el token
        // Así que podemos loguear al usuario directamente
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        console.log('Registro exitoso:', response.data);
        navigate('/lobby'); // Redirigir al Lobby
      })
      .catch((err) => {
        console.error('Error de registro:', err);
        if (err.response) {
            // Mostrar mensaje de error del servidor en caso de fallo
            setError(err.response.data.message); 
        } else {
            setError('Error al conectar con el servidor');
        }
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1a1a]">
      <div className="bg-[#2a2a2a] p-8 rounded-lg shadow-xl w-full max-w-md border border-gray-700">
        
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          ♟️ Crear Cuenta
        </h2>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded mb-4 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Campo Nuevo: Username */}
          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">Nombre de Usuario</label>
            <input 
              type="text" 
              name="username" 
              value={formData.username} 
              onChange={handleChange} 
              className="w-full p-3 bg-[#1a1a1a] border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Ej: MagnusCarlsen"
              required 
              minLength={3}
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              className="w-full p-3 bg-[#1a1a1a] border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="tu@email.com"
              required 
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">Contraseña</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              className="w-full p-3 bg-[#1a1a1a] border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="••••••••"
              required 
              minLength={6}
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors duration-200">
            Registrarse y Jugar
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;