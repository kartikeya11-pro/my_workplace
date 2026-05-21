const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.use(verifyToken);

router.get('/project/:projectId', inventoryController.getInventoryByProject);
router.patch('/:inventoryId/usage', inventoryController.updateUsage);

module.exports = router;
