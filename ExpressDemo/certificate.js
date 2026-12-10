const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8000;

// MiddleWare
app.use(bodyParser.json());
app.use('/upload', express.static(path.join(__dirname, 'upload')));
app.use(cors());
// MySql Setup
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'training'
});
db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err.stack);
        return;
    }
    else {
        console.log('Connected To DataBase');
    }
});
// Multer Setup For File Uplodation
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'upload/');

    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// CRUD Operations

// Create Operation
app.post('/certificate', upload.single('photo'), (req, res) => {
    const { StudentName, CourseName, CompletionDate, Description } = req.body;
    const CertificateFile = req.file ? req.file.filename : null;
    const query = 'INSERT INTO Certificate(StudentName,CourseName,CompletionDate,CertificateFile,Description) VALUES (?,?,?,?,?)';
    db.query(query, [StudentName, CourseName, CompletionDate, CertificateFile, Description], (err, results) => {
        if (err) {
            console.error('Database Query Error', err);
            return res.status(500).json({ error: err.message });
        }
        res.json({ id: results.insertId, StudentName, CourseName, CompletionDate, CertificateFile, Description });
    })
})

// Read Operation

app.get('/certificate', (req, res) => {
    const query = 'SELECT * FROM Certificate';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Database Query Error', err);
            return res.status(500).json({ error: err.message })

        }
        res.json(results);
    })
})

// Update Operation
app.put('/certificate/:CertificateId', upload.single('CertificateFile'), (req, res) => {
    const { StudentName, CourseName, CompletionDate, Description } = req.body;
    const CertificateFile = req.file ? req.file.filename : null;
    const query = 'UPDATE Certificate SET StudentName=?,CourseName=?,CompletionDate=?,CertificateFile=?,Description=? WHERE CertificateId=?';
    db.query(query, [StudentName, CourseName, CompletionDate, CertificateFile, Description, req.params.CertificateId], (err, results) => {
        if (err) {
            console.error('Database Query Failed:', err);
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Certificate Updated Succesfully' });
    });

});
// Delete Operations
app.delete('/certificate/:CertificateId', (req, res) => {
    const query = 'DELETE FROM Certificate where CertificateId=?';
    db.query(query, [req.params.CertificateId], (err, results) => {
        if (err) {
            console.error('Database Query Failed:', err);
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: 'Certificate Deleted Successfully' });
    });
});

app.listen(PORT, () => {
    console.log(`Server is Running on Port Number:${PORT}`);
});
