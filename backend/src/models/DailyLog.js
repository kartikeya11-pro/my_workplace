const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const DailyLog = sequelize.define('DailyLog', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  date: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
  workers: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  wage: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00
  },
  totalLaborCost: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  workDone: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  issues: {
    type: DataTypes.TEXT,
  },
  media: {
    type: DataTypes.JSON, // Array of URLs: ['url1', 'url2']
    defaultValue: []
  },
  comments: {
    type: DataTypes.JSON, // Array of { text, authorId, authorName, createdAt }
    defaultValue: []
  },
  projectId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  engineerId: {
    type: DataTypes.UUID,
    allowNull: false
  }
}, {
  timestamps: true,
});

module.exports = DailyLog;
