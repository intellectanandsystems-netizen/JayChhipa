const db = require('../config/db');
const bcrypt = require('bcrypt');

// GET all users
exports.getAllUsers = (req, res) => {
    const sql = `
        SELECT id, name, email, phone, role, isActive
        FROM users
    `;

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        res.status(200).json({
            success: true,
            users: result
        });
    });
};

// ADMIN creates a user
exports.createUser = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;

        if (!name || !email || !phone || !password || !role) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const allowedRoles = ['student', 'faculty', 'technician'];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid role'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const checkSql = 'SELECT id FROM users WHERE email = ?';

        db.query(checkSql, [normalizedEmail], async (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (result.length > 0) {
                return res.status(409).json({
                    success: false,
                    message: 'Email already exists'
                });
            }

            try {
                const hashedPassword = await bcrypt.hash(password, 10);

                const insertSql = `
                    INSERT INTO users
                    (name, email, phone, password, role)
                    VALUES (?, ?, ?, ?, ?)
                `;

                db.query(
                    insertSql,
                    [
                        name.trim(),
                        normalizedEmail,
                        phone,
                        hashedPassword,
                        role
                    ],
                    (err, result) => {
                        if (err) {
                            return res.status(500).json({
                                success: false,
                                message: 'Unable to create user'
                            });
                        }

                        res.status(201).json({
                            success: true,
                            message: 'User created successfully',
                            userId: result.insertId
                        });
                    }
                );
            } catch (error) {
                res.status(500).json({
                    success: false,
                    message: 'Password hashing failed'
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// ACTIVATE or DEACTIVATE a user
exports.updateUserStatus = (req, res) => {
    const userId = Number(req.params.id);
    const { isActive } = req.body;

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid user ID'
        });
    }

    if (typeof isActive !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: 'isActive must be true or false'
        });
    }

    if (userId === req.user.id && isActive === false) {
        return res.status(400).json({
            success: false,
            message: 'You cannot deactivate your own account'
        });
    }

    const sql = 'UPDATE users SET isActive = ? WHERE id = ?';

    db.query(sql, [isActive, userId], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: isActive
                ? 'User activated successfully'
                : 'User deactivated successfully'
        });
    });
};
// ADMIN assigns complaint to technician
exports.assignComplaint = (req, res) => {
    const complaintId = Number(req.params.id);
    const { technicianId } = req.body;

    if (!Number.isInteger(complaintId) || complaintId <= 0 ||
        !Number.isInteger(technicianId) || technicianId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Valid complaint ID and technician ID are required'
        });
    }

    const checkSql = `
        SELECT id FROM users
        WHERE id = ? AND role = 'technician' AND isActive = TRUE
    `;

    db.query(checkSql, [technicianId], (err, users) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Active technician not found'
            });
        }

        const updateSql = `
            UPDATE complaints
            SET assignedTo = ?
            WHERE id = ?
        `;

        db.query(updateSql, [technicianId, complaintId], (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Complaint not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Complaint assigned successfully'
            });
        });
    });
};