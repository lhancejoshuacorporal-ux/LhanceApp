const mysql = require('mysql2/promise');
const fs = require('fs');
require('dotenv').config();

async function dump() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'admin',
        password: process.env.DB_PASSWORD || 'admin1234',
        database: process.env.DB_NAME || 'shippingling_db'
    });
    const tables = ['ships', 'routes', 'schedules'];
    let dumpContent = '';

    for (const table of tables) {
        const [rows] = await connection.execute(`SELECT * FROM ${table}`);
        if (rows.length > 0) {
            dumpContent += `\n-- Data for ${table}\n`;
            dumpContent += `INSERT INTO ${table} (${Object.keys(rows[0]).join(', ')}) VALUES\n`;
            const valueStrings = rows.map(row => {
                const values = Object.values(row).map(val => {
                    if (val === null) return 'NULL';
                    if (typeof val === 'string') return `'${val.replace(/'/g, "''")}'`;
                    if (val instanceof Date) return `'${val.toISOString().slice(0, 19).replace('T', ' ')}'`;
                    return val;
                });
                return `(${values.join(', ')})`;
            });
            dumpContent += valueStrings.join(',\n') + ';\n';
        }
    }

    fs.writeFileSync('shippingling_db_data.sql', dumpContent);
    console.log('Database data exported to shippingling_db_data.sql');
    await connection.end();
}

dump().catch(console.error);
