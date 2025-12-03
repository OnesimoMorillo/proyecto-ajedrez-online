import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Lobby = () => {
    const navigate = useNavigate();
    const [rooms, setRooms] = useState([]);
    const [isCreating, setIsCreating] = useState(false); // Para mostrar carga

    // Cargar salas al iniciar
    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response = await api.get('/rooms');
                setRooms(response.data);
            } catch (error) {
                if(error.response?.status === 401) navigate('/login');
            }
        };
        fetchRooms();
    }, [navigate]);

    // Lógica para crear sala nueva
    const handleCreateRoom = async () => {
        setIsCreating(true);
        try {
            const response = await api.post('/rooms');
            // La respuesta trae: { message: "...", room: { roomId: "room-xyz", ... } }
            const newRoomId = response.data.room.roomId;
            
            // Redirigimos inmediatamente a la sala creada
            navigate(`/game/${newRoomId}`);
        } catch (error) {
            console.error('Error creando sala:', error);
            alert('No se pudo crear la sala');
        } finally {
            setIsCreating(false);
        }
    };

// Lógica para unirse a una sala existente
    const handleJoinRoom = async (roomId) => {
        try {
            // Llamamos al endpoint de unirse
            await api.post(`/rooms/join/${roomId}`);
            // Si todo sale bien, navegamos
            navigate(`/game/${roomId}`);
        } catch (error) {
            console.error('Error al unirse:', error);
            alert(error.response?.data?.message || 'No se pudo unir a la sala');
        }
    };

    return (
        <div className="min-h-screen bg-[#1a1a1a] text-white p-8">
            <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-blue-500">🏰 Lobby de Ajedrez</h1>
                <button
                    onClick={() => navigate('/profile')}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg mr-4"
                >
                    👤 Mi Perfil
                </button>
                {/* Botón para Crear Sala */}
                <button 
                    onClick={handleCreateRoom}
                    disabled={isCreating}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all transform hover:scale-105 disabled:opacity-50"
                >
                    {isCreating ? 'Creando...' : '➕ Crear Nueva Sala'}
                </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {rooms.length === 0 ? (
                    <div className="col-span-full text-center text-gray-500 mt-10">
                        <p className="text-xl">No hay salas disponibles.</p>
                        <p>¡Sé el primero en crear una!</p>
                    </div>
                ) : (
                    rooms.map(room => (
                        <div key={room.id} className="bg-[#2a2a2a] p-6 rounded-xl border border-gray-700 shadow-md hover:border-blue-500 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white">Sala #{room.roomId.split('-')[1]}</h3>
                                    <p className="text-gray-400 text-sm">Host: <span className="text-blue-400">{room.whitePlayer?.username}</span></p>
                                </div>
                                <span className="px-2 py-1 bg-green-900 text-green-300 text-xs rounded-full uppercase font-bold">
                                    {room.status}
                                </span>
                            </div>
                            
                            <button 
                                onClick={() => handleJoinRoom(room.roomId)}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors"
                            >
                                Unirse y Jugar ⚔️
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Lobby;