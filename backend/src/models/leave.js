const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  return sequelize.define('Leave', {
    id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
    userId: { type: DataTypes.INTEGER },
    leaveType: { type: DataTypes.STRING },
    startDate: { type: DataTypes.DATEONLY },
    endDate: { type: DataTypes.DATEONLY },
    halfDay: { type: DataTypes.BOOLEAN, defaultValue: false },
    reason: { type: DataTypes.TEXT },
    attachment: { type: DataTypes.STRING },
    status: { type: DataTypes.STRING, defaultValue: 'PENDING' }
  }, { tableName: 'leaves', timestamps: true });
};
