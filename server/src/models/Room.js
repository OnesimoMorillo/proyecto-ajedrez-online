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
    // Jugador Blancas
    whitePlayerId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    // Jugador Negras
    blackPlayerId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('waiting', 'playing', 'finished'),
        defaultValue: 'waiting'
    }
}, {
    timestamps: true
});

module.exports = Room;