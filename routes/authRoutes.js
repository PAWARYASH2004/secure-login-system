const express = require('express');
const router = express.Router();

const { body } = require('express-validator');

const authController = require('../controllers/authController');
const isAuthenticated = require('../middleware/authMiddleware');


/*
========================================
REGISTER ROUTE
========================================
*/
router.post(
    '/register',
    [
        body('username')
            .notEmpty()
            .withMessage('Username is required')
            .trim()
            .escape(),

        body('email')
            .isEmail()
            .withMessage('Enter a valid email')
            .normalizeEmail(),

        body('password')
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters')
    ],
    authController.register
);


/*
========================================
LOGIN ROUTE
========================================
*/
router.post('/login', authController.login);


/*
========================================
PROTECTED DASHBOARD ROUTE
========================================
*/
router.get(
    '/dashboard',
    isAuthenticated,
    authController.dashboard
);


/*
========================================
LOGOUT ROUTE
========================================
*/
router.get('/logout', authController.logout);


module.exports = router;