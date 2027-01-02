
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const errorHandler = require('./middleware/errorHandler');
const cors = require('cors');
const app = express();
// Security headers
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://localhost:5173'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Limit JSON request size
app.use(express.json({ limit: '10kb' }));

const PORT = process.env.PORT || 8000;

// Import rate limiter
const { generalLimiter } = require('./middleware/rateLimitMiddleware');

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const technicianRoutes = require('./routes/technicianRoutes');
const complaintRoutes = require('./routes/complaintRoutes');

// Check route imports
console.log('Auth:', typeof authRoutes);
console.log('Users:', typeof userRoutes);
console.log('Admin:', typeof adminRoutes);
console.log('Technician:', typeof technicianRoutes);
console.log('Complaints:', typeof complaintRoutes);

// Middleware
app.use(express.json());
app.use('/api', generalLimiter);

// Database connection
require('./config/db');

// Routes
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
app.use(errorHandler);
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
