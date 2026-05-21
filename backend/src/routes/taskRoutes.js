const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.use(verifyToken);

router.post('/', taskController.createTask);
router.get('/project/:projectId', taskController.getTasksByProject);
router.patch('/:taskId', taskController.updateTask);

module.exports = router;
