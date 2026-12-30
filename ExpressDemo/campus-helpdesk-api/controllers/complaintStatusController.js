const db = require('../config/db');

exports.updateComplaintStatus = (req, res) => {
    const complaintId = Number(req.params.id);
    const { status } = req.body;

    const allowedStatuses = [
        'pending',
        'in-progress',
        'resolved'
    ];

    if (!Number.isInteger(complaintId) || complaintId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid complaint ID'
        });
    }

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid complaint status'
        });
    }

    let sql;
    let values;

    if (req.user.role === 'technician') {
        sql = `
            UPDATE complaints
            SET status = ?
            WHERE id = ? AND assignedTo = ?
        `;

        values = [status, complaintId, req.user.id];
    } else {
        sql = `
            UPDATE complaints
            SET status = ?
            WHERE id = ?
        `;

        values = [status, complaintId];
    }

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found or not assigned to you'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Complaint status updated successfully',
            status: status
        });
    });
};