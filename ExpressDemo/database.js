const mysql = require('mysql2');

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "college"
});

con.connect(function (err) {
    if (err) {
        console.log("Database Connection Failed");
        return;
    }

    console.log("MySQL Connected Successfully");
});

module.exports = con;