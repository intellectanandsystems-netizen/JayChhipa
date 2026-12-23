const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'CampusHelpdesk'

});
db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err.message);
        return
    }
    console.log('Connected to Mysql Database:');
});
module.exports = db;