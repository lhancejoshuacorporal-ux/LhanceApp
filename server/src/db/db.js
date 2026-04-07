const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    uri: process.env.DATABASE_URL, // Format: mysql://user:password@localhost:3306/db
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

module.exports = {
    query: async (sql, params) => {
        const [results] = await pool.execute(sql, params);
        return { rows: results }; // Simulate pg structure for minimal changes elsewhere
    },
    pool, // For raw access if needed
};
