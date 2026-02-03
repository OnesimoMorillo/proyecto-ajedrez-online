const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/auth.routes'); 
const roomRoutes = require('./routes/room.routes');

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


app.use('/api/auth', authRoutes); 
app.use('/api/rooms', roomRoutes);

module.exports = app;