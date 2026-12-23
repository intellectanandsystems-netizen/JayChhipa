
const db = require('../config/db');

// Get all complaints
const getAllComplaints = (callback) => {
    const sql = 'SELECT * FROM complaints';

    db.query(sql, callback);
};

// Get complaint by ID
const getComplaintById = (id, callback) => {
    const sql = 'SELECT * FROM complaints WHERE id = ?';

    db.query(sql, [id], callback);
};

// Create new complaint
const createComplaint = (complaint, callback) => {
    const {
        title,
        description,
        category,
        location,
        priority,
        reportedBy
    } = complaint;

    const sql = `
        INSERT INTO complaints
        (title, description, category, location, priority, reportedBy)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title,
            description,
            category,
            location,
            priority || 'medium',
            reportedBy
        ],
        callback
    );
};

// Assign complaint to technician
const assignComplaint = (complaintId, technicianId, callback) => {
    const sql = `
        UPDATE complaints
        SET assignedTo = ?
        WHERE id = ?
    `;

    db.query(sql, [technicianId, complaintId], callback);
};

// Export functions
module.exports = {
    getAllComplaints,
    getComplaintById,
    createComplaint,
    assignComplaint
};
