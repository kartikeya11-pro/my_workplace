const { Project, User, Task, Material, DailyLog } = require('../models');
const { calculateHealthAndAlerts } = require('../utils/projectHealth');

exports.createProject = async (req, res) => {
  try {
    const { name, description, location, budget, endDate, customerId } = req.body;
    
    if (req.dbUser.role !== 'engineer') {
      return res.status(403).json({ success: false, message: 'Only engineers can create projects' });
    }

    const budgetNum = Number(budget) || 0;
    if (budgetNum < 0) {
      return res.status(400).json({ success: false, message: 'Budget must be a positive number' });
    }

    const project = await Project.create({
      name,
      description,
      location,
      budget: budgetNum,
      endDate: endDate || null,
      engineerId: req.dbUser.id,
      customerId: customerId || null,
      status: 'active',
      startDate: new Date()
    });
    
    res.status(201).json({ success: true, project });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ success: false, message: 'Failed to create project' });
  }
};

exports.getProjects = async (req, res) => {
  try {
    if (!req.dbUser) {
      return res.status(401).json({ success: false, message: 'User profile not found' });
    }

    let whereClause = {};
    
    if (req.dbUser.role === 'engineer') {
      whereClause = { engineerId: req.dbUser.id };
    } else if (req.dbUser.role === 'customer') {
      whereClause = { customerId: req.dbUser.id };
    }

    const projects = await Project.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'engineer', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'customer', attributes: ['id', 'name', 'email'] }
      ],
      order: [['createdAt', 'DESC']]
    });
      
    res.status(200).json({ success: true, projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch projects' });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        { model: User, as: 'engineer', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'customer', attributes: ['id', 'name', 'email'] },
        { model: Task },
        { model: Material },
        { model: DailyLog }
      ]
    });

    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    
    // Authorization check
    if (
        (req.dbUser.role === 'engineer' && project.engineerId !== req.dbUser.id) ||
        (req.dbUser.role === 'customer' && project.customerId !== req.dbUser.id)
    ) {
        return res.status(403).json({ success: false, message: 'Unauthorized access' });
    }

    const { healthScore, alerts } = calculateHealthAndAlerts(
      project.toJSON(), 
      project.Tasks || [], 
      project.Materials || [], 
      project.DailyLogs || []
    );

    res.status(200).json({ 
        success: true, 
        project: { ...project.toJSON(), healthScore, alerts } 
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch project details' });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    
    if (!project || project.engineerId !== req.dbUser.id) {
       return res.status(403).json({ success: false, message: 'Unauthorized to update this project' });
    }

    if (req.body.budget !== undefined) {
      const budgetNum = Number(req.body.budget);
      if (budgetNum < 0) {
        return res.status(400).json({ success: false, message: 'Budget must be a positive number' });
      }
      req.body.budget = budgetNum;
    }

    await project.update(req.body);
    
    res.status(200).json({ success: true, project });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ success: false, message: 'Failed to update project' });
  }
};
