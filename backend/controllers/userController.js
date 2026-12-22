const { createClient } = require('@supabase/supabase-js');

const getUserClient = (req) => {
    return createClient(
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
};

const getAllUsers = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { data, error } = await supabase
            .from('profiles')
            .select('id, full_name, email')
            .order('full_name');

        if (error) throw error;

        res.status(200).json({
            success: true,
            users: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getAllUsers };