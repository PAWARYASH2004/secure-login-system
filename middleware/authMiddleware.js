function isAuthenticated(req, res, next) {

    // Check if session exists
    if (req.session.user) {

        // User is logged in
        return next();
    }

    // User not logged in
    return res.status(401).json({
        message: 'Unauthorized Access'
    });
}

module.exports = isAuthenticated;