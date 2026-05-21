const { Payment, Project } = require('../models');

exports.createPayment = async (req, res) => {
  try {
    const { projectId, amount, date, method, notes } = req.body;
    
    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (req.dbUser.role !== 'engineer') {
      return res.status(403).json({ message: 'Only engineers can record payments' });
    }

    const payment = await Payment.create({
      projectId,
      amount: Number(amount),
      date,
      method,
      notes: notes || '',
      addedBy: req.dbUser.id
    });

    res.status(201).json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPaymentsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const payments = await Payment.findAll({
      where: { projectId },
      order: [['date', 'DESC']]
    });
    res.status(200).json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
