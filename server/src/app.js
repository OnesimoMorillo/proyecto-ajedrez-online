const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// NUEVO: Importar las rutas de autenticación
const authRoutes = require('./routes/auth.routes'); 
const roomRoutes = require('./routes/room.routes'); // NUEVO

const app = express();

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas Base
app.get('/', (req, res) => {
    res.json({
        message: '♟️ Chess Online API funcionando correctamente',
        status: 'OK'
    });
});

// NUEVO: Usar las rutas de autenticación
// Todas las rutas en authRoutes tendrán el prefijo /api/auth
// Ejemplo final: http://localhost:3000/api/auth/register
app.use('/api/auth', authRoutes); 
app.use('/api/rooms', roomRoutes); // NUEVO

module.exports = app;