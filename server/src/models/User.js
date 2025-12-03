const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // No puede haber dos usuarios con el mismo nombre
        validate: {
            len: [3, 20] // Longitud entre 3 y 20 caracteres
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
        // Aquí se guardará la contraseña ENCRIPTADA (hash)
    },
    // Estadísticas básicas (RF-019)
    gamesPlayed: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    gamesWon: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    timestamps: true // Crea automáticamente createdAt y updatedAt
});

module.exports = User;