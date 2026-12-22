const express = require('express');
const router = express.Router();

const {
    addComment,
    getComments
} = require('../controllers/commentController');

const authenticateUser = require('../middleware/authMiddleware');

// Add comment to an issue
router.post('/:id', authenticateUser, addComment);

// Get comments of an issue
router.get('/:id', authenticateUser, getComments);

module.exports = router;