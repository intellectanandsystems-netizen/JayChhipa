const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const app = express();
app.use(bodyParser.json());
app.use(cors());
const PORT = process.env.PORT || 3000;
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// create uploads folder if it does not exist
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}
//mysql setup
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'companydb'
});
db.connect(err => {
    if (err) {
        console.error('database connection failed:', err.message);
        return;
    }
    console.log('connected to database');
});
// multer setup
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });
// create employee
app.post('/employees', upload.single('photo'), (req, res) => {

    const { ename, salary, designation, dno } = req.body;

    const photo = req.file ? req.file.filename : null;

    if (!ename || !salary || !designation || !dno) {
        return res.status(400).json({
            message: 'All employee details are required'
        });
    }

    const query = `
        INSERT INTO emp
        (ename, salary, designation, dno, photo)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(query,
        [ename, salary, designation, dno, photo],
        (err, result) => {

            if (err) {
                return res.status(400).json({
                    message: err.code === 'ER_NO_REFERENCED_ROW_2'
                        ? 'Invalid department number'
                        : err.message
                });
            }

            res.status(201).json({
                message: 'Employee inserted successfully',
                eno: result.insertId,
                ename,
                salary,
                designation,
                dno,
                photo
            });
        }
    );
});
// read employee
app.get('/employees', (req, res) => {

    const query = `
        SELECT
            e.eno,
            e.ename,
            e.salary,
            e.designation,
            e.dno,
            d.dname,
            e.photo
        FROM emp e
        INNER JOIN dept d
        ON e.dno = d.dno
    `;

    db.query(query, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json(results);
    });
});

// single employee
app.get('/employees/:id', (req, res) => {

    const query = `
        SELECT e.*, d.dname
        FROM emp e
        INNER JOIN dept d
        ON e.dno = d.dno
        WHERE e.eno = ?
    `;

    db.query(query, [req.params.id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.json(results[0]);
    });
});

// update employee
app.put('/employees/:id', upload.single('photo'), (req, res) => {

    const { ename, salary, designation, dno } = req.body;

    const id = req.params.id;

    if (!ename || !salary || !designation || !dno) {
        return res.status(400).json({
            message: 'All employee details are required'
        });
    }
    const query = req.file
        ? `UPDATE emp
           SET ename=?, salary=?, designation=?, dno=?, photo=?
           WHERE eno=?`
        : `UPDATE emp
           SET ename=?, salary=?, designation=?, dno=?
           WHERE eno=?`;

    const values = req.file
        ? [ename, salary, designation, dno, req.file.filename, id]
        : [ename, salary, designation, dno, id];

    db.query(query, values, (err, result) => {

        if (err) {
            return res.status(400).json({
                message: err.code === 'ER_NO_REFERENCED_ROW_2'
                    ? 'Invalid department number'
                    : err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.json({
            message: 'Employee updated successfully'
        });
    });
});

// Delete employee
app.delete('/employees/:id', (req, res) => {

    const query = 'DELETE FROM emp WHERE eno = ?';

    db.query(query, [req.params.id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.json({
            message: 'Employee deleted successfully'
        });
    });
});

// start server
app.listen(PORT, () => {
    console.log(`Server is Running on port number:${PORT}`);
});
