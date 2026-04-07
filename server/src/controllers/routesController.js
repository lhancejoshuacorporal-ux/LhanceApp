const db = require('../db/db');

// Get all routes
exports.getAllRoutes = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM routes');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get a route by id
exports.getRouteById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db.query('SELECT * FROM routes WHERE id = ?', [id]);
        if (result.rows.length === 0) return res.status(404).json({ msg: 'Route not found' });
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Create a new route
exports.createRoute = async (req, res) => {
    try {
        const { origin, destination, duration_days } = req.body;
        const [results] = await db.pool.execute(
            'INSERT INTO routes (origin, destination, duration_days) VALUES (?, ?, ?)',
            [origin, destination, duration_days]
        );
        const [inserted] = await db.pool.execute('SELECT * FROM routes WHERE id = ?', [results.insertId]);
        res.status(201).json(inserted[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update a route
exports.updateRoute = async (req, res) => {
    try {
        const { id } = req.params;
        const { origin, destination, duration_days } = req.body;
        await db.pool.execute(
            'UPDATE routes SET origin = ?, destination = ?, duration_days = ? WHERE id = ?',
            [origin, destination, duration_days, id]
        );
        const [updated] = await db.pool.execute('SELECT * FROM routes WHERE id = ?', [id]);
        if (updated.length === 0) return res.status(404).json({ msg: 'Route not found' });
        res.status(200).json(updated[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete a route
exports.deleteRoute = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.pool.execute('DELETE FROM routes WHERE id = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ msg: 'Route not found' });
        res.status(200).json({ msg: 'Route deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
