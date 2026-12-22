const { createClient } = require('@supabase/supabase-js');

// Create Supabase client using logged-in user's token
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

// Add Comment
const addComment = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { id } = req.params;
        const { comment } = req.body;

        if (!comment || !comment.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Comment cannot be empty'
            });
        }

        const { data, error } = await supabase
            .from('comments')
            .insert([{
                issue_id: id,
                user_id: req.user.id,
                comment: comment.trim()
            }])
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            success: true,
            message: 'Comment added successfully',
            comment: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Comments for an Issue
const getComments = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { id } = req.params;

        const { data, error } = await supabase
            .from('comments')
            .select('*')
            .eq('issue_id', id)
            .order('created_at', { ascending: true });

        if (error) throw error;

        res.status(200).json({
            success: true,
            comments: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addComment,
    getComments
};