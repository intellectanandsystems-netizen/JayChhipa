const rateLimit = require('express-rate-limit');

// Common error response
const rateLimitMessage = (message) => ({
    success: false,
    message
});

// 1. General API limit: 10 requests per second
const generalLimiter = rateLimit({
    windowMs: 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: rateLimitMessage(
        'Too many API requests. Please try again shortly.'
    )
});

// 2. Login limit: 5 requests per minute
const loginLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: rateLimitMessage(
        'Too many login attempts. Please try again after one minute.'
    )
});

// 3. Registration limit: 3 requests per minute
const registerLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 3,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: rateLimitMessage(
        'Too many registration attempts. Please try again after one minute.'
    )
});

// 4. Complaint submission limit: 5 requests per minute
const complaintLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: rateLimitMessage(
        'Too many complaints submitted. Please try again after one minute.'
    )
});

module.exports = {
    generalLimiter,
    loginLimiter,
    registerLimiter,
    complaintLimiter
};