
function validateInternship(student_name, email, mobile, course, technology, duration, start_date, fees, status) {

    let errors = [];

    // Required validation
    if (!student_name || student_name.trim() === "")
        errors.push("Student name is required");

    if (!email || email.trim() === "")
        errors.push("Email is required");

    if (!mobile || mobile === "")
        errors.push("Mobile number is required");

    if (!course || course.trim() === "")
        errors.push("Course is required");

    if (!technology || technology.trim() === "")
        errors.push("Technology is required");

    if (duration === undefined || duration === "")
        errors.push("Duration is required");

    if (fees === undefined || fees === "")
        errors.push("Fees are required");

    if (status === undefined || status === null || status === "")
        errors.push("Status is required");


    // Length validation
    if (student_name && (student_name.trim().length < 3 ||
        student_name.trim().length > 50))
        errors.push("Name must contain 3 to 50 characters");


    // Email validation
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        errors.push("Enter a valid email address");


    // Mobile validation
    if (mobile && !/^[0-9]{10}$/.test(mobile))
        errors.push("Mobile number must contain exactly 10 digits");


    // Course validation
    if (course && !["BCA", "BSc IT", "MCA", "B.Tech"].includes(course))
        errors.push("Invalid course");


    // Technology validation
    if (technology && ![
        "Python",
        "Java",
        "Web Development",
        "Data Analytics",
        "Cyber Security"
    ].includes(technology))
        errors.push("Invalid technology");


    // Duration validation
    if (duration !== undefined && duration !== "") {
        if (!Number.isInteger(Number(duration)))
            errors.push("Duration must be an integer");

        if (Number(duration) < 1 || Number(duration) > 6)
            errors.push("Duration must be between 1 and 6 months");
    }
    // Date validation
    if (!start_date)
        errors.push("Start date is required");

    if (start_date && isNaN(Date.parse(start_date)))
        errors.push("Invalid start date");

    // Fees validation
    if (fees !== undefined && fees !== "") {
        if (isNaN(Number(fees)) ||
            Number(fees) < 1000 ||
            Number(fees) > 50000)
            errors.push("Fees must be between 1000 and 50000");
    }


    // Status validation
    if (typeof status !== "string" ||
        !["Applied", "Approved", "Rejected"].includes(status)) {
        errors.push("Invalid application status");
    }

    return errors;
}

module.exports = validateInternship;
