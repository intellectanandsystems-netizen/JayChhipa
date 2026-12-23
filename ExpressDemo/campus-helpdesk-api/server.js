
const express = require('express');
const db = require('./config/db');

const app = express();

const PORT = 8000;

// Middleware to handle JSON data
app.use(express.json());

// API 1: Welcome message
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to My College HelpDesk'
    });
});

// API 2: Server health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server running',
        status: 'Healthy'
    });
});

// API 3: API version
app.get('/api/version', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Campus Helpdesk API Version',
        version: '1.0.0'
    });
});

// Handle invalid routes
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
