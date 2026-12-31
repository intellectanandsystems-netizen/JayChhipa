const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/authorizeRoles');

const complaintController = require('../controllers/complaintController');

const {
    updateComplaintStatus
} = require('../controllers/complaintStatusController');

// All routes require login
router.use(authMiddleware);

// 1. Create complaint
router.post(
    '/',
    authorizeRoles('student', 'faculty'),
    complaintController.createComplaint
);

// 2. Get all complaints
router.get(
    '/',
    authorizeRoles('student', 'faculty', 'technician', 'admin'),
    complaintController.getAllComplaints
);

// 3. Get complaint by ID
router.get(
    '/:id',
    authorizeRoles('student', 'faculty', 'technician', 'admin'),
    complaintController.getComplaintById
);

// 4. Update complaint
router.put(
    '/:id',
    authorizeRoles('student', 'faculty', 'admin'),
    complaintController.updateComplaint
);

// 5. Delete complaint
router.delete(
    '/:id',
    authorizeRoles('student', 'faculty', 'admin'),
    complaintController.deleteComplaint
);

// 6. Update complaint status
router.patch(
    '/:id/status',
    authorizeRoles('technician', 'admin'),
    updateComplaintStatus
);

module.exports = router;