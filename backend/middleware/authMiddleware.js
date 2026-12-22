const supabase = require('../config/database');

const authenticateUser = async (req, res, next) => {
    try {
        // Get token from request header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access token required'
            });
        }

        const token = authHeader.split(' ')[1];

        // Verify token with Supabase
        const { data, error } = await supabase.auth.getUser(token);
        console.log('Supabase authentication error:', error);

        if (error || !data.user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }
        

        // Store user details in request
        req.user = data.user;
        req.accessToken = token;

        next();

    } catch (error) {
        console.error('Authentication Error:', error);

        res.status(500).json({
            success: false,
            message: 'Authentication failed'
        });
    }
};

module.exports = authenticateUser;