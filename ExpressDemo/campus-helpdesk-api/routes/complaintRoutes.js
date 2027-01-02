const express = require('express');
const router = express.Router();
const validateId = require('../middleware/validateId');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/authorizeRoles');

const validateRequest = require('../middleware/validateRequest');

const {
    complaintSchema,
    complaintUpdateSchema,
    statusSchema
} = require('../utils/validationSchemas');

const complaintController = require('../controllers/complaintController');

const {
    updateComplaintStatus
} = require('../controllers/complaintStatusController');

// Create complaint
router.post(
    '/',
    authMiddleware,
    validateRequest(complaintSchema),
    complaintController.createComplaint
);

// Get complaints
router.get(
    '/',
    authMiddleware,
    complaintController.getAllComplaints
);

// Get complaint by ID
router.get(
    '/:id',
    authMiddleware,
    validateId,
    complaintController.getComplaintById
);

// Update complaint
router.put(
    '/:id',
    authMiddleware,
    validateId,
    authorizeRoles('student', 'faculty', 'admin'),
    validateRequest(complaintUpdateSchema),
    complaintController.updateComplaint
);

// Delete complaint
router.delete(
    '/:id',
    authMiddleware,
    validateId,
    authorizeRoles('admin'),
    complaintController.deleteComplaint
);

// Update complaint status
router.patch(
    '/:id/status',
    authMiddleware,
    validateId,
    authorizeRoles('technician', 'admin'),
    validateRequest(statusSchema),
    updateComplaintStatus
);

module.exports = router;