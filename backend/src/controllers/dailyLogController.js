const { DailyLog, Project, User } = require('../models');

exports.createLog = async (req, res) => {
  try {
    const { projectId, date, weather, workers, workDone } = req.body;
    
    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    
    if (req.dbUser.role !== 'engineer' && req.dbUser.id !== project.engineerId) {
      return res.status(403).json({ message: 'Only the assigned engineer can add a log' });
    }

    const log = await DailyLog.create({
      projectId,
      date,
      weather,
      workers,
      workDone,
      engineerId: req.dbUser.id,
      comments: []
    });

    res.status(201).json({ success: true, log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getLogsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (
      (req.dbUser.role === 'engineer' && project.engineerId !== req.dbUser.id) ||
      (req.dbUser.role === 'customer' && project.customerId !== req.dbUser.id)
    ) {
      return res.status(403).json({ message: 'Unauthorized access to project logs' });
    }

    const logs = await DailyLog.findAll({
      where: { projectId },
      order: [['date', 'DESC']]
    });

    res.status(200).json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { logId } = req.params;
    const { text } = req.body;

    const log = await DailyLog.findByPk(logId);
    if (!log) return res.status(404).json({ message: 'Log not found' });

    const project = await Project.findByPk(log.projectId);
    if (
      (req.dbUser.role === 'engineer' && project.engineerId !== req.dbUser.id) ||
      (req.dbUser.role === 'customer' && project.customerId !== req.dbUser.id)
    ) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const newComment = {
      text,
      authorId: req.dbUser.id,
      authorName: req.dbUser.name,
      createdAt: new Date().toISOString()
    };
    
    const comments = log.comments || [];
    comments.push(newComment);

    await log.update({ comments });
    
    res.status(201).json({ success: true, log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
