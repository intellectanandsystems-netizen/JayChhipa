const db = require('../config/db');

// 1. CREATE COMPLAINT
exports.createComplaint = (req, res) => {
    const {
        title,
        description,
        category,
        location,
        priority
    } = req.body;

    if (!title || !description || !category || !location) {
        return res.status(400).json({
            success: false,
            message: 'Title, description, category and location are required'
        });
    }

    const allowedPriorities = ['low', 'medium', 'high'];

    if (priority && !allowedPriorities.includes(priority)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid priority'
        });
    }

    const sql = `
        INSERT INTO complaints
        (title, description, category, location, priority, reportedBy)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title.trim(),
            description.trim(),
            category.trim(),
            location.trim(),
            priority || 'medium',
            req.user.id
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Unable to create complaint'
                });
            }

            res.status(201).json({
                success: true,
                message: 'Complaint created successfully',
                complaintId: result.insertId
            });
        }
    );
};


// 2. GET ALL COMPLAINTS
exports.getAllComplaints = (req, res) => {

    let sql = 'SELECT * FROM complaints';
    let values = [];

    // Students and faculty can see only their own complaints
    if (req.user.role === 'student' || req.user.role === 'faculty') {
        sql += ' WHERE reportedBy = ?';
        values.push(req.user.id);
    }

    // Technicians can see only their assigned complaints
    if (req.user.role === 'technician') {
        sql += ' WHERE assignedTo = ?';
        values.push(req.user.id);
    }

    sql += ' ORDER BY createdAt DESC';

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        res.status(200).json({
            success: true,
            totalComplaints: result.length,
            complaints: result
        });
    });
};


// 3. GET COMPLAINT BY ID
exports.getComplaintById = (req, res) => {
    const complaintId = Number(req.params.id);

    if (!Number.isInteger(complaintId) || complaintId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid complaint ID'
        });
    }

    const sql = 'SELECT * FROM complaints WHERE id = ?';

    db.query(sql, [complaintId], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        const complaint = result[0];

        // Check access permission
        if (
            req.user.role !== 'admin' &&
            complaint.reportedBy !== req.user.id &&
            complaint.assignedTo !== req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: 'You cannot access this complaint'
            });
        }

        res.status(200).json({
            success: true,
            complaint: complaint
        });
    });
};


// 4. UPDATE COMPLAINT
exports.updateComplaint = (req, res) => {

    const complaintId = Number(req.params.id);

    if (!Number.isInteger(complaintId) || complaintId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid complaint ID'
        });
    }

    // Only these fields are allowed
    const allowedFields = [
        'title',
        'description',
        'category',
        'location',
        'priority'
    ];

    // Check unexpected fields
    const receivedFields = Object.keys(req.body);

    const invalidFields = receivedFields.filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Unauthorized fields: ' + invalidFields.join(', ')
        });
    }

    const {
        title,
        description,
        category,
        location,
        priority
    } = req.body;

    if (!title || !description || !category || !location) {
        return res.status(400).json({
            success: false,
            message: 'All complaint fields are required'
        });
    }

    const allowedPriorities = ['low', 'medium', 'high'];

    if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid priority'
        });
    }

    const sql = `
        UPDATE complaints
        SET title = ?, description = ?, category = ?,
            location = ?, priority = ?
        WHERE id = ?
        ${req.user.role !== 'admin' ? 'AND reportedBy = ?' : ''}
    `;

    const values = [
        title.trim(),
        description.trim(),
        category.trim(),
        location.trim(),
        priority,
        complaintId
    ];

    if (req.user.role !== 'admin') {
        values.push(req.user.id);
    }

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Unable to update complaint'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found or you cannot update it'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Complaint updated successfully'
        });

    });
};


// 5. DELETE COMPLAINT
exports.deleteComplaint = (req, res) => {
    const complaintId = Number(req.params.id);

    if (!Number.isInteger(complaintId) || complaintId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid complaint ID'
        });
    }

    let sql = 'DELETE FROM complaints WHERE id = ?';
    let values = [complaintId];

    // Non-admin users can delete only their own complaints
    if (req.user.role !== 'admin') {
        sql += ' AND reportedBy = ?';
        values.push(req.user.id);
    }

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Unable to delete complaint'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found or you cannot delete it'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Complaint deleted successfully'
        });
    });
};