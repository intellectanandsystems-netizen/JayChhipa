
const db = require('../config/db');

// Get all users
const getAllUsers = (callback) => {
    const sql = 'SELECT id, name, email, phone, role, isActive FROM users';

    db.query(sql, callback);
};

// Get user by ID
const getUserById = (id, callback) => {
    const sql = 'SELECT id, name, email, phone, role, isActive FROM users WHERE id = ?';

    db.query(sql, [id], callback);
};

// Create new user
const createUser = (user, callback) => {
    const { name, email, password, phone, role } = user;

    const sql = `
        INSERT INTO users (name, email, password, phone, role)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, password, phone, role || 'student'],
        callback
    );
};

// Export functions
module.exports = {
    getAllUsers,
    getUserById,
    createUser
};
