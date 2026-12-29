
const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
    getProfile,
    getMe
} = require('../controllers/userController');

// Protected profile API
router.get('/profile', authMiddleware, getProfile);

// Protected user information API
router.get('/me', authMiddleware, getMe);

module.exports = router;
