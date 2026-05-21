const { Task, Project } = require('../models');

exports.updateProjectProgress = async (projectId) => {
  try {
    const tasks = await Task.findAll({ where: { projectId } });
    if (tasks.length === 0) return;
    
    const completedTasks = tasks.filter(task => task.status === 'completed').length;
    const progress = Math.round((completedTasks / tasks.length) * 100);
    
    await Project.update({ progress }, { where: { id: projectId } });
  } catch (error) {
    console.error('Error updating project progress:', error);
  }
};

exports.createTask = async (req, res) => {
  try {
    const { projectId, title, description, status, priority, dueDate } = req.body;
    
    const task = await Task.create({
      projectId,
      title,
      description,
      status: status || 'todo',
      priority: priority || 'medium',
      dueDate
    });

    await this.updateProjectProgress(projectId);

    res.status(201).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByPk(id);

    if (!task) return res.status(404).json({ message: 'Task not found' });

    await task.update(req.body);

    await this.updateProjectProgress(task.projectId);

    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getTasksByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const tasks = await Task.findAll({ where: { projectId } });
    res.status(200).json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
