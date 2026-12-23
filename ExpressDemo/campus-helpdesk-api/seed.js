
const db = require('./config/db');

// Create a sample user first
const userSql = `
    INSERT INTO users (name, email, password, phone, role)
    VALUES (?, ?, NULL, ?, ?)
    ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)
`;

db.query(
    userSql,
    ['Rahul Patel', 'rahul@gmail.com', '9876543210', 'student'],
    (err, result) => {

        if (err) {
            console.log('User insertion error:', err.message);
            db.end();
            return;
        }

        const userId = result.insertId;

        // Insert sample complaints
        const complaintSql = `
            INSERT INTO complaints
            (title, description, category, location, priority, reportedBy)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const complaints = [
            [
                'Projector not working',
                'Projector is not displaying output.',
                'Equipment',
                'Room 204',
                'high',
                userId
            ],
            [
                'Internet not working',
                'WiFi connection is unavailable.',
                'Internet',
                'Computer Lab',
                'medium',
                userId
            ]
        ];

        db.query(complaintSql, complaints[0], (err, result) => {

            if (err) {
                console.log('Complaint insertion error:', err.message);
                db.end();
                return;
            }

            console.log('First complaint inserted!');

            db.query(complaintSql, complaints[1], (err, result) => {

                if (err) {
                    console.log('Complaint insertion error:', err.message);
                } else {
                    console.log('Second complaint inserted!');
                    console.log('Sample data inserted successfully!');
                }

                db.end();
            });
        });
    }
);
