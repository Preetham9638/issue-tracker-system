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

const getDashboardCounts = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const statuses = ['open', 'in_progress', 'closed'];
        const counts = {};

        for (const status of statuses) {
            const { count, error } = await supabase
                .from('issues')
                .select('*', { count: 'exact', head: true })
                .eq('status', status);

            if (error) throw error;

            counts[status] = count || 0;
        }

        counts.total = counts.open + counts.in_progress + counts.closed;

        res.status(200).json({
            success: true,
            dashboard: counts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getDashboardCounts };