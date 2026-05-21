const express = require('express');
const router = express.Router();
const dailyLogController = require('../controllers/dailyLogController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');

router.use(verifyToken);

router.post('/', requireRole('engineer'), dailyLogController.createLog);
router.get('/project/:projectId', dailyLogController.getLogsByProject);
router.post('/:logId/comments', dailyLogController.addComment);

module.exports = router;
