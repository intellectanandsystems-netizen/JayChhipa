
const express = require('express');
const con = require('./database');
const validateStudent = require('./validation');

const app = express();

app.use(express.json());

// 1. CREATE STUDENT
app.post('/students', function (req, res) {
    const { rno, name, sem, course } = req.body;

    let errors = validateStudent(rno, name, sem, course);

    if (errors.length > 0)
        return res.status(400).json({ errors });

    let sql = "INSERT INTO student VALUES (?, ?, ?, ?)";

    con.query(sql, [rno, name.trim(), sem, course.trim()],
        function (err, result) {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY')
                    return res.status(409).json({
                        message: "Roll number already exists"
                    });

                return res.status(500).json({
                    message: "Database error"
                });
            }

            res.status(201).json({
                message: "Student Inserted Successfully"
            });
        });
});


// 2. READ ALL STUDENTS
app.get('/students', function (req, res) {
    let sql = "SELECT * FROM student";

    con.query(sql, function (err, result) {
        if (err)
            return res.status(500).json(err);

        res.json(result);
    });
});


// READ SINGLE STUDENT
app.get('/students/:rno', function (req, res) {
    let rno = req.params.rno;

    if (!/^[1-9]\d*$/.test(rno))
        return res.status(400).json({
            message: "Invalid roll number"
        });

    let sql = "SELECT * FROM student WHERE rno = ?";

    con.query(sql, [rno], function (err, result) {
        if (err)
            return res.status(500).json(err);

        if (result.length === 0)
            return res.status(404).json({
                message: "Student Not Found"
            });

        res.json(result[0]);
    });
});


// 3. UPDATE STUDENT
app.put('/students/:rno', function (req, res) {
    const rno = req.params.rno;
    const { name, sem, course } = req.body;

    if (!/^[1-9]\d*$/.test(rno))
        return res.status(400).json({
            message: "Invalid roll number"
        });

    let errors = validateStudent(rno, name, sem, course);

    if (errors.length > 0)
        return res.status(400).json({ errors });

    let sql = "UPDATE student SET name=?, sem=?, course=? WHERE rno=?";

    con.query(sql, [name.trim(), sem, course.trim(), rno],
        function (err, result) {
            if (err)
                return res.status(500).json(err);

            if (result.affectedRows === 0)
                return res.status(404).json({
                    message: "Student Not Found"
                });

            res.json({
                message: "Student Updated Successfully"
            });
        });
});


// 4. DELETE STUDENT
app.delete('/students/:rno', function (req, res) {
    const rno = req.params.rno;

    if (!/^[1-9]\d*$/.test(rno))
        return res.status(400).json({
            message: "Invalid roll number"
        });

    let sql = "DELETE FROM student WHERE rno = ?";

    con.query(sql, [rno], function (err, result) {
        if (err)
            return res.status(500).json(err);

        if (result.affectedRows === 0)
            return res.status(404).json({
                message: "Student Not Found"
            });

        res.json({
            message: "Student Deleted Successfully"
        });
    });
});


// START SERVER
app.listen(3000, function () {
    console.log("Server running on port 3000");
});
