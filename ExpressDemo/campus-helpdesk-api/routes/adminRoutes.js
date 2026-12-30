const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/authorizeRoles');

const {
    getAllUsers,
    createUser,
    updateUserStatus,
    assignComplaint
} = require('../controllers/adminController');

// All routes below require Admin login
router.use(authMiddleware, authorizeRoles('admin'));

router.get('/users', getAllUsers);

router.post('/users', createUser);

router.patch('/users/:id/status', updateUserStatus);

router.patch('/complaints/:id/assign', assignComplaint);

module.exports = router;