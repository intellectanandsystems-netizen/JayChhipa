const Joi = require('joi');

// Registration validation
const registerSchema = Joi.object({
    name: Joi.string().min(3).required(),

    email: Joi.string().email().required(),

    phone: Joi.string().required(),

    password: Joi.string().min(6).required(),

    role: Joi.string()
        .valid('student', 'faculty', 'technician')
        .default('student')
});

// Login validation
const loginSchema = Joi.object({
    email: Joi.string().email().required(),

    password: Joi.string().required()
});

// Complaint validation
const complaintSchema = Joi.object({
    title: Joi.string().min(3).required(),

    description: Joi.string().min(5).required(),

    category: Joi.string().required(),

    location: Joi.string().required(),

    priority: Joi.string()
        .valid('low', 'medium', 'high')
        .default('medium')
});
// Complaint update validation
const complaintUpdateSchema = Joi.object({
    title: Joi.string().min(3),
    description: Joi.string().min(5),
    category: Joi.string(),
    location: Joi.string(),
    priority: Joi.string().valid('low', 'medium', 'high')
}).min(1);

// Complaint status validation
const statusSchema = Joi.object({
    status: Joi.string()
        .valid('pending', 'in-progress', 'resolved', 'rejected')
        .required()
});

module.exports = {
    registerSchema,
    loginSchema,
    complaintSchema,
    complaintUpdateSchema,
    statusSchema
};