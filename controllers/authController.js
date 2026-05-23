const bcrypt = require('bcrypt');
const { validationResult } = require('express-validator');

const saltRounds = 10;


/*
========================================
REGISTER USER (TEMPORARY MODE)
========================================
*/
exports.register = async (req, res) => {

    // Validate Input
    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({
            errors: errors.array()
        });
    }

    const { username, email, password } = req.body;

    try {

        // Hash password temporarily
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        console.log('Temporary Registered User:');

        console.log({
            username,
            email,
            hashedPassword
        });

        // Temporary success response
        return res.status(200).json({

            message: 'Registration successful (Temporary Mode)',

            user: {
                username,
                email
            }
        });

    } catch (error) {

        return res.status(500).json({

            error: error.message
        });
    }
};


/*
========================================
LOGIN USER (WITHOUT DATABASE)
========================================
*/
exports.login = (req, res) => {

    // Get email and password from frontend
    const { email, password } = req.body;


    // Temporary Test Credentials
    if (
        email === 'admin@gmail.com' &&
        password === 'admin123'
    ) {

        // Create Session
        req.session.user = {

            email: email
        };

        // Send Success Response
        return res.status(200).json({

            message: 'Login successful'
        });
    }


    // Invalid Credentials
    return res.status(401).json({

        message: 'Invalid credentials'
    });
};


/*
========================================
LOGOUT USER
========================================
*/
exports.logout = (req, res) => {

    req.session.destroy((err) => {

        if (err) {

            return res.status(500).json({

                message: 'Logout failed'
            });
        }

        // Clear Session Cookie
        res.clearCookie('connect.sid');

        return res.status(200).json({

            message: 'Logged out successfully'
        });
    });
};


/*
========================================
DASHBOARD
========================================
*/
exports.dashboard = (req, res) => {

    // Check Session
    if (!req.session.user) {

        return res.status(401).json({

            message: 'Unauthorized Access'
        });
    }

    return res.status(200).json({

        message: 'Welcome to Dashboard',

        user: req.session.user
    });
};