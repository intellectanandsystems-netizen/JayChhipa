// app.js
const express = require('express');
const bodyParser = require('body-parser');
const connection = require('./db');
const cors=require('cors');

const app = express();

app.use(bodyParser.json());

app.use(cors())
// Create a new student

app.post('/students', (req, res) => {
  const { rno, name, sem } = req.body;
  const query = 'INSERT INTO student2 (rno, name, sem) VALUES (?, ?, ?)';
  connection.query(query, [rno, name, sem], (err, results) => {
    if (err) {
      console.error('Error inserting student:', err);
      res.status(500).send('Server error');
    } else {
      res.status(201).send('Student created');
    }
  });
});

// Read all students
app.get('/students', (req, res) => {
  const query = 'SELECT * FROM student2';
  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching students:', err);
      res.status(500).send('Server error');
    } else {
      res.status(200).json(results);
    }
  });
});

// Read a single student by rno
app.get('/students/:rno', (req, res) => {
  const { rno } = req.params;
  const query = 'SELECT * FROM student2 WHERE rno = ?';
  connection.query(query, [rno], (err, results) => {
    if (err) {
      console.error('Error fetching student:', err);
      res.status(500).send('Server error');
    } else if (results.length === 0) {
      res.status(404).send('Student not found');
    } else {
      res.status(200).json(results[0]);
    }
  });
});

// Update a student
app.put('/students/:rno', (req, res) => {
  const { rno } = req.params;
  const { name, sem} = req.body;
  const query = 'UPDATE student2 SET name = ?, sem = ? WHERE rno = ?';
  connection.query(query, [name, sem, rno], (err, results) => {
    if (err) {
      console.error('Error updating student:', err);
      res.status(500).send('Server error');
    } else if (results.affectedRows === 0) {
      res.status(404).send('Student not found');
    } else {
      res.status(200).send('Student updated');
    }
  });
});

// Delete a student
app.delete('/students/:rno', (req, res) => {
  const { rno } = req.params;
  const query = 'DELETE FROM student2 WHERE rno = ?';
  connection.query(query, [rno], (err, results) => {
    if (err) {
      console.error('Error deleting student:', err);
      res.status(500).send('Server error');
    } else if (results.affectedRows === 0) {
      res.status(404).send('Student not found');
    } else {
      res.status(200).send('Student deleted');
    }
  });
});

// Start the server
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
