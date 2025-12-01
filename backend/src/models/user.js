const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING, unique: true },
    mobile: { type: DataTypes.STRING },
    passwordHash: { type: DataTypes.STRING },
    role: { type: DataTypes.STRING, defaultValue: 'employee' },
    department: { type: DataTypes.STRING },
    designation: { type: DataTypes.STRING },
    joiningDate: { type: DataTypes.DATE }
  }, { tableName: 'users', timestamps: true });

  User.prototype.verifyPassword = function(plain){
    return bcrypt.compare(plain, this.passwordHash);
  }

  return User;
};
