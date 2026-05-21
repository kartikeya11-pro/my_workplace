const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Inventory = sequelize.define('Inventory', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  itemName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  totalQuantity: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  unit: {
    type: DataTypes.STRING,
  },
  remainingQuantity: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  projectId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
}, {
  timestamps: true,
});

module.exports = Inventory;
