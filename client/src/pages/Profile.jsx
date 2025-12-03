import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        api.get('/auth/me')
            .then(res => setUser(res.data))
            .catch(() => navigate('/login'));
    }, [navigate]);

    if (!user) return <div className="text-white text-center mt-20">Cargando perfil...</div>;

    // Calcular porcentaje de victoria
    const winRate = user.gamesPlayed > 0 
        ? ((user.gamesWon / user.gamesPlayed) * 100).toFixed(1) 
        : 0;

    return (
        <div className="min-h-screen bg-[#1a1a1a] text-white p-8">
            <button 
                onClick={() => navigate('/lobby')}
                className="mb-8 text-blue-400 hover:text-blue-300 font-bold"
            >
                ← Volver al Lobby
            </button>

            <div className="max-w-2xl mx-auto bg-[#2a2a2a] rounded-2xl p-8 shadow-2xl border border-gray-700">
                <div className="flex items-center gap-6 mb-8 border-b border-gray-700 pb-8">
                    <div className="h-20 w-20 bg-blue-600 rounded-full flex items-center justify-center text-3xl font-bold">
                        {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">{user.username}</h1>
                        <p className="text-gray-400">{user.email}</p>
                        <p className="text-sm text-gray-500 mt-1">Miembro desde: {new Date(user.createdAt).toLocaleDateString()}</p>
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-6 text-yellow-400">📊 Estadísticas de Batalla</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Tarjeta 1: Partidas Jugadas */}
                    <div className="bg-[#1a1a1a] p-4 rounded-lg text-center border border-gray-700">
                        <p className="text-gray-400 mb-2">Partidas Jugadas</p>
                        <p className="text-4xl font-bold text-white">{user.gamesPlayed}</p>
                    </div>

                    {/* Tarjeta 2: Victorias */}
                    <div className="bg-[#1a1a1a] p-4 rounded-lg text-center border border-gray-700">
                        <p className="text-gray-400 mb-2">Victorias</p>
                        <p className="text-4xl font-bold text-green-500">{user.gamesWon}</p>
                    </div>

                    {/* Tarjeta 3: Win Rate */}
                    <div className="bg-[#1a1a1a] p-4 rounded-lg text-center border border-gray-700">
                        <p className="text-gray-400 mb-2">Ratio de Victoria</p>
                        <p className="text-4xl font-bold text-blue-400">{winRate}%</p>
                    </div>
                </div>

                {/* Botón Cerrar Sesión */}
                <button 
                    onClick={() => {
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        navigate('/login');
                    }}
                    className="mt-10 w-full bg-red-600/20 hover:bg-red-600/40 text-red-500 py-3 rounded border border-red-900 transition-colors"
                >
                    Cerrar Sesión
                </button>
            </div>
        </div>
    );
};

export default Profile;