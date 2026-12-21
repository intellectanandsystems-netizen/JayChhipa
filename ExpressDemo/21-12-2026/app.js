const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const ratelimit = require('express-rate-limit');
require('dotenv').config();
const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5500"
}));
// rate limiting
const limiter = ratelimit({
    windowsMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        message: "Too Many requests Try Again Later"
    }
});
app.use(limiter);
// welcome route
app.get('/', (req, res) => {
    res.send("Secure Expense API is running!");
});
// api routes
app.use("/api/auth", require("./routes/authroutes"));
app.use("/api/expenses", require("./routes/expensesroutes"));

// handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
