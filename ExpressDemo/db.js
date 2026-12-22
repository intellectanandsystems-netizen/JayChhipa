const mysql = require('mysql2');
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'computer'
});
connection.connect((err) => {
    if (err) {
        console.error('Error Connecting to MySql:', err.stack);
        return;
    }
    console.log('Connected to MySql as ID' + connection.threadId);
});
module.exports = connection;
