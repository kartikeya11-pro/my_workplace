const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Material = sequelize.define('Material', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  unit: {
    type: DataTypes.STRING, // kg, bags, etc.
  },
  cost: {
    type: DataTypes.DECIMAL(15, 2),
    defaultValue: 0,
  },
  vendor: {
    type: DataTypes.STRING,
  },
  billUrl: {
    type: DataTypes.STRING, // mandatory in UI
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Verified'),
    defaultValue: 'Pending',
  },
  projectId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
}, {
  timestamps: true,
});

module.exports = Material;
