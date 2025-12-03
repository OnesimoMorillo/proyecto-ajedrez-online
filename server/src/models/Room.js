const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Room = sequelize.define('Room', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    roomId: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true // Ejemplo: "chess-Room-8392"
    },
    // Jugador Blancas (Host)
    whitePlayerId: {
        type: DataTypes.INTEGER,
        allowNull: true // Puede estar vacío al inicio si definimos lógica diferente, pero por ahora el creador es blancas
    },
    // Jugador Negras (Oponente)
    blackPlayerId: {
        type: DataTypes.INTEGER,
        allowNull: true // Vacío hasta que alguien se una
    },
    status: {
        type: DataTypes.ENUM('waiting', 'playing', 'finished'),
        defaultValue: 'waiting'
    }
}, {
    timestamps: true
});

module.exports = Room;