const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middlewares/authMiddleware');

// Public or semi-public route depending on how registration works
// We will secure it partially by relying on valid Firebase tokens (req.body parsing)
// But best practice is to put `verifyToken` on syncUser if we expect the token in Headers.
router.post('/sync', verifyToken, authController.syncUser);

router.post('/create-customer', verifyToken, authController.createCustomer);

router.get('/customers', verifyToken, authController.getCustomers);

router.get('/me', verifyToken, authController.getMe);

module.exports = router;
