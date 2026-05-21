const User = require('./User');
const Project = require('./Project');
const Task = require('./Task');
const Material = require('./Material');
const DailyLog = require('./DailyLog');
const Inventory = require('./Inventory');
const Document = require('./Document');
const Payment = require('./Payment');

// Define Relationships
User.hasMany(Project, { as: 'engineerProjects', foreignKey: 'engineerId' });
User.hasMany(Project, { as: 'customerProjects', foreignKey: 'customerId' });
Project.belongsTo(User, { as: 'engineer', foreignKey: 'engineerId' });
Project.belongsTo(User, { as: 'customer', foreignKey: 'customerId' });

Project.hasMany(Task, { foreignKey: 'projectId' });
Task.belongsTo(Project, { foreignKey: 'projectId' });

Project.hasMany(Material, { foreignKey: 'projectId' });
Material.belongsTo(Project, { foreignKey: 'projectId' });

Project.hasMany(DailyLog, { foreignKey: 'projectId' });
DailyLog.belongsTo(Project, { foreignKey: 'projectId' });

Project.hasMany(Inventory, { foreignKey: 'projectId' });
Inventory.belongsTo(Project, { foreignKey: 'projectId' });

Project.hasMany(Document, { foreignKey: 'projectId' });
Document.belongsTo(Project, { foreignKey: 'projectId' });

Project.hasMany(Payment, { foreignKey: 'projectId' });
Payment.belongsTo(Project, { foreignKey: 'projectId' });

module.exports = {
  User,
  Project,
  Task,
  Material,
  DailyLog,
  Inventory,
  Document,
  Payment
};
