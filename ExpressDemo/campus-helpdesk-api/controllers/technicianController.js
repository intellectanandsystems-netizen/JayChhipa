const db = require('../config/db');

// GET complaints assigned to logged-in technician
exports.getAssignedTasks = (req, res) => {
    const technicianId = req.user.id;

    const sql = `
        SELECT *
        FROM complaints
        WHERE assignedTo = ?
    `;

    db.query(sql, [technicianId], (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Assigned tasks fetched successfully',
            tasks: result
        });
    });
};