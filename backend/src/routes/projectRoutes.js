const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');

// Protect all project routes with auth check
router.use(verifyToken);

router.post('/', requireRole('engineer'), projectController.createProject);
router.get('/', projectController.getProjects);
router.get('/:id', projectController.getProjectById);
router.put('/:id', requireRole('engineer'), projectController.updateProject);

module.exports = router;
