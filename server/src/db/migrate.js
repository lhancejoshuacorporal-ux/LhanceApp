const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

const migrate = async () => {
    let connection;
    try {
        connection = await mysql.createConnection({
            uri: process.env.DATABASE_URL,
            multipleStatements: true,
        });

        const sql = fs.readFileSync(path.join(__dirname, 'mysql_init.sql'), 'utf8');
        await connection.query(sql);
        console.log('MySQL Database migrated successfully');
        process.exit(0);
    } catch (err) {
        console.error('Migration failed:', err.message);
        process.exit(1);
    } finally {
        if (connection) await connection.end();
    }
};

migrate();
