const express = require('express');
const router = express.Router();
const materialController = require('../controllers/materialController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.use(verifyToken);

router.post('/', materialController.createMaterial);
router.get('/project/:projectId', materialController.getMaterialsByProject);

module.exports = router;
