const express = require('express');
const bodyparser = require('body-parser');
const mysql = require('mysql2');
const cors = require('cors');
const validateInternship = require('./internship_validate');

const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'internship'
});

con.connect((err) => {
    if (err) {
        console.error('MySQL connection failed:', err.message);
        return;
    }
    console.log('Connected to MySQL (internship)');
});

con.on('error', (err) => {
    console.error('MySQL error:', err.message);
});
const app = express();
app.use(bodyparser.json());
app.use(cors());


// Insert Record

app.post('/internship', (req, res) => {

    const {
        student_name, email, mobile, course,
        technology, duration, start_date, fees, status
    } = req.body;
    console.log(req.body);
    // Validation
    const errors = validateInternship(
        student_name, email, mobile, course,
        technology, duration, start_date, fees, status
    );

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const query = `INSERT INTO internship
    (student_name, email, mobile, course, technology,
    duration, start_date, fees, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    con.query(query, [
        student_name,
        email,
        mobile,
        course,
        technology,
        duration,
        start_date,
        fees,
        status
    ], (err, results) => {

        if (err) {
            console.log("MYSQL ERROR:", err);
            return res.status(500).json({
                message: "Database insertion failed",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Internship inserted successfully",
            data: results
        });
    });
});

// read record
app.get('/internship', (req, res) => {
    const query = 'SELECT * FROM internship';
    con.query(query, (err, results) => {
        if (err) {
            console.error('Error Reading internship', err);
            return res.status(500).send('Server Error');
        }
        res.status(200).json(results);
    });
});

// update record

app.put('/internship/:internship_id', (req, res) => {

    const {
        student_name, email, mobile, course,
        technology, duration, start_date, fees, status
    } = req.body;

    const errors = validateInternship(
        student_name, email, mobile, course,
        technology, duration, start_date, fees, status
    );

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const query = `UPDATE internship SET
    student_name=?, email=?, mobile=?, course=?,
    technology=?, duration=?, start_date=?, fees=?, status=?
    WHERE internship_id=?`;

    con.query(query, [
        student_name, email, mobile, course,
        technology, duration, start_date, fees,
        status, req.params.internship_id
    ], (err, results) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (results.affectedRows === 0) {
            return res.status(404).send('Internship not found');
        }

        res.json({ message: 'Internship updated successfully' });
    });
});

// delete record 
app.delete('/internship/:internship_id', (req, res) => {
    const query = 'DELETE FROM internship WHERE internship_id=?';
    con.query(query, [req.params.internship_id], (err, results) => {
        if (err) {
            console.error('Error deleting internship', err);
            return res.status(500).send('Server Error');
        }
        res.status(200).json(results);
    });
});
app.get('/', (req, res) => {
    res.send('Internship API is working');
});
const PORT = 8000;

app.listen(PORT, () => {
    console.log(`server is running on port number:${PORT}`);

});
