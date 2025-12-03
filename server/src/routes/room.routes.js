const express = require('express');
const router = express.Router();
const roomController = require('../controllers/room.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth, roomController.createRoom);
router.get('/', auth, roomController.getRooms);

// NUEVO: Obtener sala por ID (ej: /api/rooms/room-xyz)
router.get('/:roomId', auth, roomController.getRoomById);

// NUEVO: Unirse a sala (ej: /api/rooms/join/room-xyz)
router.post('/join/:roomId', auth, roomController.joinRoom);

module.exports = router;