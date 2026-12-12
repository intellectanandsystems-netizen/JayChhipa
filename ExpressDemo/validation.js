function validateStudent(rno, name, sem, course) {
    let errors = [];

    // Required validation
    if (rno === undefined || rno === "")
        errors.push("Roll number is required");

    if (!name || name.trim() === "")
        errors.push("Name is required");

    if (sem === undefined || sem === "")
        errors.push("Semester is required");

    if (!course || course.trim() === "")
        errors.push("Course is required");

    // Type validation
    if (!Number.isInteger(Number(rno)) ||
        Number(rno) <= 0)
        errors.push("Roll number must be a positive integer");

    if (!Number.isInteger(Number(sem)))
        errors.push("Semester must be an integer");

    // Length validation
    if (name && (name.trim().length < 3 ||
        name.trim().length > 50))
        errors.push("Name must contain 3 to 50 characters");

    // Format validation
    if (name && !/^[A-Za-z .'-]+$/.test(name.trim()))
        errors.push("Name must contain only letters and valid name characters");

    // Range validation
    if (Number(sem) < 1 || Number(sem) > 8)
        errors.push("Semester must be between 1 and 8");

    // Course length validation
    if (course && (course.trim().length < 2 ||
        course.trim().length > 50))
        errors.push("Course must contain 2 to 50 characters");

    return errors;
}

module.exports = validateStudent;