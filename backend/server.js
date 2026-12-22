const express = require('express');
const cors = require('cors');
require('dotenv').config();

const supabase = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const issueRoutes = require('./routes/issueRoutes');
const commentRoutes = require('./routes/commentRoutes');
const userRoutes = require('./routes/userRoutes');

const authenticateUser = require('./middleware/authMiddleware');
const authorizeRole = require('./middleware/roleMiddleware');

const { getDashboardCounts } = require('./controllers/dashboardController');

const app = express();

// Middleware
app.use(cors({
    origin: "https://issue-tracker-system-alpha.vercel.app",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
// Home route
app.get('/', (req, res) => {
    res.send('Issue Tracker API is running!');
});

// Test Supabase connection
app.get('/api/test', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('issues')
            .select('id')
            .limit(1);

        if (error) throw error;

        res.status(200).json({
            success: true,
            message: 'Successfully connected to Supabase!',
            data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Issue routes
app.use('/api/issues', issueRoutes);

// Comment routes
app.use('/api/comments', commentRoutes);

// User routes (Admin only)
app.use('/api/users', userRoutes);

// Protected route
app.get('/api/protected', authenticateUser, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'You are authenticated!',
        user: {
            id: req.user.id,
            email: req.user.email
        }
    });
});

// Admin Dashboard
app.get(
    '/api/admin/dashboard',
    authenticateUser,
    authorizeRole(['admin']),
    getDashboardCounts
);

// User Dashboard
app.get(
    '/api/user/dashboard',
    authenticateUser,
    authorizeRole(['user']),
    getDashboardCounts
);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});