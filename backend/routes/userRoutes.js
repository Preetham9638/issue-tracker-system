const express = require('express');
const router = express.Router();

const { getAllUsers } = require('../controllers/userController');

const authenticateUser = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/roleMiddleware');

router.get('/', authenticateUser, authorizeRole(['admin']), getAllUsers);

module.exports = router;