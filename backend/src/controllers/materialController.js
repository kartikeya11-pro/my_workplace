const { Material, Project, Inventory } = require('../models');

exports.createMaterial = async (req, res) => {
  try {
    const { projectId, name, category, quantityOrdered, unit, unitPrice, vendorName, orderDate } = req.body;
    
    const project = await Project.findByPk(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    // Authorization check
    if (req.dbUser.role !== 'engineer' && project.engineerId !== req.dbUser.id) {
      return res.status(403).json({ message: 'Only the assigned engineer can add materials' });
    }

    const totalCost = Number(quantityOrdered) * Number(unitPrice);

    const material = await Material.create({
      projectId,
      name,
      category,
      quantity: Number(quantityOrdered),
      unit,
      cost: totalCost,
      vendorName,
      orderDate
    });

    // Update Inventory
    let inventory = await Inventory.findOne({
      where: { projectId, itemName: name }
    });
      
    if (inventory) {
      await inventory.update({
        totalQuantity: Number(inventory.totalQuantity) + Number(quantityOrdered),
        remainingQuantity: Number(inventory.remainingQuantity) + Number(quantityOrdered)
      });
    } else {
      await Inventory.create({
        projectId,
        itemName: name,
        totalQuantity: Number(quantityOrdered),
        unit,
        remainingQuantity: Number(quantityOrdered)
      });
    }

    res.status(201).json({ success: true, material });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMaterialsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const materials = await Material.findAll({
      where: { projectId },
      order: [['orderDate', 'DESC']]
    });
    res.status(200).json({ success: true, materials });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
