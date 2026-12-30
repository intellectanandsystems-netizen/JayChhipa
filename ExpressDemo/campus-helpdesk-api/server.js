
require('dotenv').config();

const express = require('express');

const app = express();


const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());

// Database connection
require('./config/db');

// Authentication routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const technicianRoutes = require('./routes/technicianRoutes');
const complaintRoutes = require('./routes/complaintRoutes');



app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/technician', technicianRoutes);
app.use('/api/complaints', complaintRoutes);



// Welcome API
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Campus Helpdesk API'
    });
});

// Health API
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server running'
    });
});

// Version API
app.get('/api/version', (req, res) => {
    res.json({
        success: true,
        version: '1.0.0'
    });
});

// Invalid route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
