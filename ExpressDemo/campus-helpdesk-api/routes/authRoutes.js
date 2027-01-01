
const express = require('express');
const router = express.Router();

const {
    register,
    login
} = require('../controllers/authController');

const {
    loginLimiter,
    registerLimiter
} = require('../middleware/rateLimitMiddleware');

console.log('Register:', typeof register);
console.log('Login:', typeof login);
console.log('Register Limiter:', typeof registerLimiter);
console.log('Login Limiter:', typeof loginLimiter);

router.post('/register', registerLimiter, register);
router.post('/login', loginLimiter, login);

module.exports = router;
