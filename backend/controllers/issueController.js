const { createClient } = require('@supabase/supabase-js');

// Create Supabase client using the logged-in user's token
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

// Create Issue
const createIssue = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { title, description, priority } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: 'Title and description are required'
            });
        }

        const validPriorities = ['low', 'medium', 'high'];

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid priority'
            });
        }

        const { data, error } = await supabase
            .from('issues')
            .insert([{
                title,
                description,
                priority: priority || 'medium',
                created_by: req.user.id
            }])
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            success: true,
            message: 'Issue created successfully',
            issue: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Issues
const getAllIssues = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { data, error } = await supabase
            .from('issues')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        res.status(200).json({
            success: true,
            issues: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Single Issue
const getIssueById = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { id } = req.params;

        const { data, error } = await supabase
            .from('issues')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;

        res.status(200).json({
            success: true,
            issue: data
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: 'Issue not found'
        });
    }
};

// Update Issue
const updateIssue = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { id } = req.params;
        const { title, description, priority, status } = req.body;

        const validPriorities = ['low', 'medium', 'high'];
        const validStatuses = ['open', 'in_progress', 'closed'];

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid priority'
            });
        }

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        const updates = {
            updated_at: new Date().toISOString()
        };

        if (title !== undefined) updates.title = title;
        if (description !== undefined) updates.description = description;
        if (priority !== undefined) updates.priority = priority;
        if (status !== undefined) updates.status = status;

        const { data, error } = await supabase
            .from('issues')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;

        res.status(200).json({
            success: true,
            message: 'Issue updated successfully',
            issue: data
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Issue
const deleteIssue = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { id } = req.params;

        const { error } = await supabase
            .from('issues')
            .delete()
            .eq('id', id);

        if (error) throw error;

        res.status(200).json({
            success: true,
            message: 'Issue deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Assign Issue to User (Admin only)
const assignIssue = async (req, res) => {
    try {
        const supabase = getUserClient(req);

        const { id } = req.params;
        const { assigned_to } = req.body;

        if (!assigned_to) {
            return res.status(400).json({
                success: false,
                message: 'User ID is required'
            });
        }

        // Check whether the assigned user exists
        const { data: user, error: userError } = await supabase
            .from('profiles')
            .select('id')
            .eq('id', assigned_to)
            .single();

        if (userError || !user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Assign issue
        const { data, error } = await supabase
            .from('issues')
            .update({
                assigned_to,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;

        res.status(200).json({
            success: true,
            message: 'Issue assigned successfully',
            issue: data
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Export controller functions
module.exports = {
    createIssue,
    getAllIssues,
    getIssueById,
    updateIssue,
    deleteIssue,
    assignIssue
};