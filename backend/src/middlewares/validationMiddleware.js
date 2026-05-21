const { body, param, validationResult } = require('express-validator');

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

// Password validation rules
const passwordValidation = body('password')
  .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
  .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
  .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
  .matches(/[0-9]/).withMessage('Password must contain at least one number')
  .matches(/[@$!%*?&]/).withMessage('Password must contain at least one special character (@$!%*?&)');

// Email validation
const emailValidation = body('email')
  .isEmail().withMessage('Please provide a valid email address')
  .normalizeEmail();

// Auth validations
const validateLogin = [
  body('email').isEmail().withMessage('Invalid email format').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

const validateRegister = [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2-50 characters'),
  body('email').isEmail().withMessage('Invalid email format').normalizeEmail(),
  body('role').isIn(['engineer', 'site_manager']).withMessage('Invalid role'),
  passwordValidation,
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('Passwords do not match');
    }
    return true;
  }),
  handleValidationErrors
];

// Project validations
const validateCreateProject = [
  body('name').trim().isLength({ min: 3, max: 100 }).withMessage('Project name must be between 3-100 characters'),
  body('location').trim().isLength({ min: 3, max: 100 }).withMessage('Location must be between 3-100 characters'),
  body('budget').isFloat({ min: 0 }).withMessage('Budget must be a positive number'),
  body('startDate').isISO8601().withMessage('Start date must be a valid date'),
  body('description').optional().trim().isLength({ max: 1000 }).withMessage('Description must be under 1000 characters'),
  handleValidationErrors
];

// Material validations
const validateCreateMaterial = [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Material name must be between 2-100 characters'),
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  body('unit').trim().isLength({ min: 1, max: 20 }).withMessage('Unit must be specified'),
  body('rate').isFloat({ min: 0 }).withMessage('Rate must be a positive number'),
  body('supplier').trim().isLength({ min: 2, max: 100 }).withMessage('Supplier name must be valid'),
  handleValidationErrors
];

// Task validations
const validateCreateTask = [
  body('title').trim().isLength({ min: 3, max: 100 }).withMessage('Task title must be between 3-100 characters'),
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description must be under 500 characters'),
  body('assignedTo').isLength({ min: 1 }).withMessage('Task must be assigned to someone'),
  body('dueDate').isISO8601().withMessage('Due date must be a valid date'),
  body('priority').isIn(['low', 'medium', 'high']).withMessage('Invalid priority level'),
  handleValidationErrors
];

// Payment validations
const validateCreatePayment = [
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
  body('paymentMethod').trim().isLength({ min: 2, max: 50 }).withMessage('Payment method must be specified'),
  body('description').optional().trim().isLength({ max: 200 }).withMessage('Description must be under 200 characters'),
  handleValidationErrors
];

// ID validation
const validateObjectId = param('id')
  .matches(/^[0-9a-fA-F]{24}$/).withMessage('Invalid ID format');

module.exports = {
  validateLogin,
  validateRegister,
  validateCreateProject,
  validateCreateMaterial,
  validateCreateTask,
  validateCreatePayment,
  validateObjectId,
  handleValidationErrors
};
