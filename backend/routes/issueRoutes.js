const express = require('express');
const router = express.Router();

const {
    createIssue,
    getAllIssues,
    getIssueById,
    updateIssue,
    deleteIssue,
    assignIssue
} = require('../controllers/issueController');

const authenticateUser = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/roleMiddleware');

// Create Issue
router.post('/', authenticateUser, createIssue);

// Get All Issues
router.get('/', authenticateUser, getAllIssues);

// Get Single Issue
router.get('/:id', authenticateUser, getIssueById);

// Update Issue
router.put('/:id', authenticateUser, updateIssue);

// Delete Issue
router.delete('/:id', authenticateUser, deleteIssue);

// Assign Issue (Admin only)
router.put(
    '/:id/assign',
    authenticateUser,
    authorizeRole(['admin']),
    assignIssue
);

module.exports = router;