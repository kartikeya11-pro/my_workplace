const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.use(verifyToken);

router.post('/', documentController.createDocument);
router.get('/project/:projectId', documentController.getDocumentsByProject);

module.exports = router;
