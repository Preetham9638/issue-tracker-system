const { createClient } = require('@supabase/supabase-js');

const authorizeRole = (allowedRoles) => {
    return async (req, res, next) => {
        try {
            const userClient = createClient(
                process.env.SUPABASE_URL,
                process.env.SUPABASE_KEY,
                {
                    global: {
                        headers: {
                            Authorization: `Bearer ${req.accessToken}`
                        }
                    },
                    auth: {
                        persistSession: false,
                        autoRefreshToken: false
                    }
                }
            );

            const { data, error } = await userClient
                .from('profiles')
                .select('role')
                .eq('id', req.user.id)
                .single();

            if (error || !data) {
                return res.status(403).json({
                    success: false,
                    message: 'User role not found'
                });
            }

            if (!allowedRoles.includes(data.role)) {
                return res.status(403).json({
                    success: false,
                    message: 'Access denied. Insufficient permissions.'
                });
            }

            req.userRole = data.role;

            next();

        } catch (error) {
            console.error('Authorization Error:', error);

            res.status(500).json({
                success: false,
                message: 'Authorization failed'
            });
        }
    };
};

module.exports = authorizeRole;