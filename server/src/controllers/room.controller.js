const { Room, User } = require('../models');

// Función auxiliar para generar IDs de sala amigables (Ej: "chess-17a4")
const generateRoomId = () => {
    return 'room-' + Math.random().toString(36).substr(2, 6);
};

exports.createRoom = async (req, res) => {
    try {
        // 1. Obtenemos el ID del usuario desde el token (gracias al middleware auth)
        const userId = req.user.id;

        // 2. Crear la sala en base de datos
        const newRoom = await Room.create({
            roomId: generateRoomId(),
            whitePlayerId: userId, // El creador juega con blancas por defecto
            status: 'waiting'     // Estado inicial
        });

        res.status(201).json({
            message: 'Sala creada exitosamente',
            room: newRoom
        });

    } catch (error) {
        console.error('Error al crear sala:', error);
        res.status(500).json({ message: 'Error al crear la sala' });
    }
};

exports.getRooms = async (req, res) => {
    try {
        // 1. Buscar todas las salas que estén en espera ('waiting')
        // Incluimos (include) los datos del jugador de blancas para mostrar quién creó la sala
        const rooms = await Room.findAll({
            where: { status: 'waiting' },
            include: [
                { 
                    model: User, 
                    as: 'whitePlayer', 
                    attributes: ['username', 'gamesWon'] // Solo queremos mostrar esto, no el password
                }
            ],
            order: [['createdAt', 'DESC']] // Las más nuevas primero
        });

        res.json(rooms);

    } catch (error) {
        console.error('Error al obtener salas:', error);
        res.status(500).json({ message: 'Error al obtener salas' });
    }
};

exports.joinRoom = async (req, res) => {
    try {
        const { roomId } = req.params;
        const userId = req.user.id; // El ID del que intenta entrar

        // 1. Buscar la sala
        const room = await Room.findOne({ where: { roomId } });
        if (!room) {
            return res.status(404).json({ message: 'Sala no encontrada' });
        }

        // 2. Verificar si ya está dentro (si es el creador o ya se había unido)
        if (room.whitePlayerId === userId || room.blackPlayerId === userId) {
            return res.json({ message: 'Ya eres parte de la sala', room });
        }

        // 3. Verificar si está llena
        if (room.blackPlayerId) {
            return res.status(400).json({ message: 'La sala está llena' });
        }

        // 4. Asignar al usuario como Jugador Negras y cambiar estado
        room.blackPlayerId = userId;
        room.status = 'playing'; // ¡Empieza el juego!
        await room.save();

        res.json({ message: 'Te has unido exitosamente', room });

    } catch (error) {
        console.error('Error al unirse a sala:', error);
        res.status(500).json({ message: 'Error al unirse a la sala' });
    }
};

// OBTENER DATOS DE UNA SALA ESPECÍFICA (Para saber quién soy al entrar)
exports.getRoomById = async (req, res) => {
    try {
        const { roomId } = req.params;
        const room = await Room.findOne({ 
            where: { roomId },
            include: [ // Traer nombres de ambos jugadores
                { model: User, as: 'whitePlayer', attributes: ['id', 'username'] },
                { model: User, as: 'blackPlayer', attributes: ['id', 'username'] }
            ]
        });

        if (!room) return res.status(404).json({ message: 'Sala no encontrada' });

        res.json(room);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener sala' });
    }
};