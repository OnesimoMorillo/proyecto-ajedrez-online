const { Sequelize } = require('sequelize');

// Usamos las variables de entorno para no dejar contraseñas en el código
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
        logging: false, // Ponlo en true si quieres ver cada consulta SQL en la consola
    }
);

module.exports = sequelize;