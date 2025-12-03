require('dotenv').config();
const http = require('http');
const app = require('./src/app');
const sequelize = require('./src/config/database');
require('./src/models/index');

// 1. Importar el inicializador de sockets
const { initializeSocket } = require('./src/sockets/socketManager'); // NUEVO

const server = http.createServer(app);

// 2. Inicializar Sockets pasando el servidor HTTP
const io = initializeSocket(server); // NUEVO: ¡Sockets activados!

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('✅ Base de Datos conectada.');
        await sequelize.sync({ force: false });
        
        server.listen(PORT, () => {
            console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('❌ Error fatal:', error);
    }
}

startServer();