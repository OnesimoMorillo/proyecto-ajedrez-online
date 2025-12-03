const User = require('./User');
const Room = require('./Room');

// Definir relaciones
Room.belongsTo(User, { as: 'whitePlayer', foreignKey: 'whitePlayerId' });
Room.belongsTo(User, { as: 'blackPlayer', foreignKey: 'blackPlayerId' });

module.exports = {
    User,
    Room
};