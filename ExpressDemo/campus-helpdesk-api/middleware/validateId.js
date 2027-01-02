const validateId = (req, res, next) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid ID. ID must be a positive integer.'
        });
    }

    next();
};

module.exports = validateId;