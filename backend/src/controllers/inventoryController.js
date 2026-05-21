const { Inventory } = require('../models');

exports.getInventoryByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const inventory = await Inventory.findAll({ where: { projectId } });
    res.status(200).json({ success: true, inventory });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateUsage = async (req, res) => {
  try {
    const { id } = req.params;
    const { usedQuantity } = req.body;

    const item = await Inventory.findByPk(id);

    if (!item) return res.status(404).json({ message: 'Inventory item not found' });

    const newRemaining = Number(item.remainingQuantity) - Number(usedQuantity);
    await item.update({
      remainingQuantity: newRemaining
    });

    res.status(200).json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
