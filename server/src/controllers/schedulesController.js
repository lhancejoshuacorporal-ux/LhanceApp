const db = require('../db/db');

// Get all schedules with ship and route names
exports.getAllSchedules = async (req, res) => {
    try {
        const queryText = `
            SELECT s.*, sh.name as ship_name, r.origin, r.destination 
            FROM schedules s
            JOIN ships sh ON s.ship_id = sh.id
            JOIN routes r ON s.route_id = r.id
        `;
        const result = await db.query(queryText);
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Create a new schedule
exports.createSchedule = async (req, res) => {
    try {
        const { ship_id, route_id, departure_at, arrival_at } = req.body;
        const [results] = await db.pool.execute(
            'INSERT INTO schedules (ship_id, route_id, departure_at, arrival_at) VALUES (?, ?, ?, ?)',
            [ship_id, route_id, departure_at, arrival_at]
        );
        const [inserted] = await db.pool.execute('SELECT * FROM schedules WHERE id = ?', [results.insertId]);
        res.status(201).json(inserted[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update a schedule
exports.updateSchedule = async (req, res) => {
    try {
        const { id } = req.params;
        const { ship_id, route_id, departure_at, arrival_at } = req.body;
        await db.pool.execute(
            'UPDATE schedules SET ship_id = ?, route_id = ?, departure_at = ?, arrival_at = ? WHERE id = ?',
            [ship_id, route_id, departure_at, arrival_at, id]
        );
        const [updated] = await db.pool.execute('SELECT * FROM schedules WHERE id = ?', [id]);
        if (updated.length === 0) return res.status(404).json({ msg: 'Schedule not found' });
        res.status(200).json(updated[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete a schedule
exports.deleteSchedule = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.pool.execute('DELETE FROM schedules WHERE id = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ msg: 'Schedule not found' });
        res.status(200).json({ msg: 'Schedule deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
