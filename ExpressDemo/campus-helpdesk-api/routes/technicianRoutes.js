const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/authorizeRoles');

const {
    getAssignedTasks
} = require('../controllers/technicianController');

router.get(
    '/tasks',
    authMiddleware,
    authorizeRoles('technician'),
    getAssignedTasks
);

module.exports = router;