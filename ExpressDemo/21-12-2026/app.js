const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');
require('dotenv').config();

// Import your authController.js file
const authController = require('./authController');

const app = express();

// Security & parsing middleware
app.use(helmet());
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5500"
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100,
    message: {
        message: "Too Many requests Try Again Later"
    }
});
app.use(limiter);

// Welcome route
app.get('/', (req, res) => {
    res.send("Secure Expense API is running!");
});

// Auth routes connected directly to authController.js
app.post("/api/auth/register", authController.register);
app.post("/api/auth/login", authController.login);

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
