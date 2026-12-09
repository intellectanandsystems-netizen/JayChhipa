const express = require("express");
const bodyParser = require("body-parser");
const connection = require("./db");
const cors = require("cors");
const app = express();

app.use(bodyParser.json());
app.use(cors());
// create a new service requests
app.post('/services', (req, res) => {
    const { customerName, mobile, deviceType, brand, problem, estimatedCost, status, receivedDate } = req.body;
    const query = 'INSERT INTO servicesrequest (customerName, mobile, deviceType, brand, problem, estimatedCost, status, receivedDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    connection.query(
        query,
        [customerName, mobile, deviceType, brand, problem, estimatedCost, status, receivedDate],
        (err, results) => {
            if (err) {
                console.error('Error inserting service request:', err);
                return res.status(500).send('Server error');
            }
            res.status(201).send('Service request created');
        }
    );

})
// read all service requests
app.get('/services', (req, res) => {
    const query = 'SELECT * FROM servicesrequest';
    connection.query(query, (err, results) => {
        if (err) {
            console.error('Error Fetching Service Request:', err);
            res.status(500).send('Server Error');
        } else {
            res.status(200).json(results);
        }
    });
});
// read a single server request by requestId

app.get('/services/:requestId', (req, res) => {
    const { requestId } = req.params;
    const query = 'SELECT * FROM servicesrequest WHERE requestId=?';
    connection.query(query, [requestId], (err, results) => {
        if (err) {
            console.error('Error Fetching RequestId:', err);
            res.status(500).send('Server Error');

        }
        else if (results.length === 0) {
            res.status(404).send('Request Not Found');
        }
        else {
            res.status(200).json(results[0]);
        }
    });
});
// update a Service request status
app.put('/services/:requestId', (req, res) => {
    const { requestId } = req.params;
    const { status } = req.body;
    const query = 'UPDATE servicesrequest SET status=? WHERE requestId=?';
    connection.query(query, [status, requestId], (err, results) => {
        if (err) {
            console.error('Error Updating Request:', err);
            res.status(500).send('Server Error');

        }
        else if (results.affectedRows === 0) {
            res.status(404).send('Request Not Found');
        }
        else {
            res.status(200).send('Request Updated');
        }


    });
});
// Delete a Request
app.delete('/services/:requestId', (req, res) => {
    const { requestId } = req.params;
    const query = 'DELETE FROM servicesrequest WHERE requestId=?';
    connection.query(query, [requestId], (err, results) => {
        if (err) {
            console.error('Error Deleting Request:', err)
            res.status(500).send('Server Error');

        }
        else if (results.affectedRows === 0) {
            res.status(404).send('No Such Request Found');
        }
        else {
            res.status(200).send('Service Request Deleted');
        }
    });
});

// Start server
const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Server is Running on Port Number ${PORT}`);

});