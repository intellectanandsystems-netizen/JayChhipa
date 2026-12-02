const express = require('express');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// First route
app.get('/', (req, res) => {
    res.send("Welcome to Express Server");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});