app.get('/course/:id', (req, res) => {

    const courseId = req.params.id;

    res.send("Course ID: " + courseId);

});