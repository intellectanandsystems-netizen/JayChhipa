
const db = require('../config/db');

// Get logged-in user's profile
exports.getProfile = (req, res) => {

    const userId = req.user.id;

    const sql = `
        SELECT id, name, email, phone, role, isActive
        FROM users
        WHERE id = ?
    `;

    db.query(sql, [userId], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        if (!result[0].isActive) {
            return res.status(403).json({
                success: false,
                message: 'Account is inactive'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Profile fetched successfully',
            user: result[0]
        });
    });
};

// Get logged-in user's basic information
exports.getMe = (req, res) => {

    res.status(200).json({
        success: true,
        message: 'Logged-in user information',
        user: req.user
    });

};
