const jwt = require('jsonwebtoken');
const db = require('../config/db');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. No token provided.'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const sql = `
            SELECT id, role, isActive
            FROM users
            WHERE id = ?
        `;

        db.query(sql, [decoded.id], (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (result.length === 0 || !result[0].isActive) {
                return res.status(403).json({
                    success: false,
                    message: 'Account is inactive or unavailable'
                });
            }

            req.user = {
                id: result[0].id,
                role: result[0].role
            };

            next();
        });

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

module.exports = authMiddleware;