
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Temporary storage for learning
let users = [];

exports.register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check existing email
        const existingUser = users.find(
            user => user.email === email
        );

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user
        const newUser = {
            id: users.length + 1,
            name: name,
            email: email,
            password: hashedPassword,
            role: "user"
        };

        users.push(newUser);

        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {

        res.status(500).json({
            message: "Registration failed"
        });

    }
};


exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Find user
        const user = users.find(
            user => user.email === email
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );

        res.json({
            message: "Login successful",
            token: token
        });

    } catch (error) {

        res.status(500).json({
            message: "Login failed"
        });

    }
};
