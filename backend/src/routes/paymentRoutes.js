const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.use(verifyToken);

router.post('/', paymentController.createPayment);
router.get('/project/:projectId', paymentController.getPaymentsByProject);

module.exports = router;
