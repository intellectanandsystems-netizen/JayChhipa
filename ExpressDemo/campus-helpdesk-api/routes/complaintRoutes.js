const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/authorizeRoles');

const {
    updateComplaintStatus
} = require('../controllers/complaintStatusController');

router.patch(
    '/:id/status',
    authMiddleware,
    authorizeRoles('technician', 'admin'),
    updateComplaintStatus
);

module.exports = router;