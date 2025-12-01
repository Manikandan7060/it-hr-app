const sequelize = require('../config/db');
const User = require('./user')(sequelize);
const Leave = require('./leave')(sequelize);

// associations
User.hasMany(Leave, { foreignKey: 'userId' });
Leave.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, User, Leave };
