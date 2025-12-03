const socketIO = require('socket.io');
// IMPORTANTE: Importar modelos para actualizar DB
const { Room, User } = require('../models'); 

let io;

const initializeSocket = (server) => {
    io = socketIO(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"]
        }
    });

    io.on('connection', (socket) => {
        console.log(`🔌 Jugador conectado: ${socket.id}`);

        socket.on('join_room', (roomId) => {
            socket.join(roomId);
            console.log(`Jugador en sala ${roomId}`);
        });

        socket.on('make_move', (data) => {
            socket.to(data.roomId).emit('receive_move', data);
        });

        // NUEVO: Evento de Fin de Juego
        socket.on('game_over', async (data) => {
            const { roomId, winnerId, reason } = data; // winnerId puede ser null si es empate
            console.log(`🏁 Fin de partida en ${roomId}. Ganador: ${winnerId}`);

            try {
                // 1. Buscar la sala
                const room = await Room.findOne({ where: { roomId } });
                if (!room) return;

                // 2. Actualizar estado de la sala
                room.status = 'finished';
                await room.save();

                // 3. Si hubo ganador, actualizar sus estadísticas
                if (winnerId) {
                    // Sumar victoria al ganador
                    await User.increment({ gamesWon: 1, gamesPlayed: 1 }, { where: { id: winnerId } });
                    
                    // Sumar partida jugada al perdedor (buscar cuál es)
                    const loserId = room.whitePlayerId === winnerId ? room.blackPlayerId : room.whitePlayerId;
                    if (loserId) {
                        await User.increment({ gamesPlayed: 1 }, { where: { id: loserId } });
                    }
                } else {
                    // Es empate: Sumar partida jugada a ambos
                    if (room.whitePlayerId) await User.increment({ gamesPlayed: 1 }, { where: { id: room.whitePlayerId } });
                    if (room.blackPlayerId) await User.increment({ gamesPlayed: 1 }, { where: { id: room.blackPlayerId } });
                }

                // 4. Avisar a ambos jugadores que se acabó (para mostrar modal)
                io.to(roomId).emit('game_ended', { winnerId, reason });

            } catch (error) {
                console.error('Error actualizando stats:', error);
            }
        });

        socket.on('disconnect', () => {
            // Aquí manejaremos desconexiones luego
            console.log('Usuario desconectado');
        });
    });

    return io;
};

module.exports = { initializeSocket };