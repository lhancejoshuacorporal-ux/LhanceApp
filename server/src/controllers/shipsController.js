const db = require('../db/db');

// Get all ships
exports.getAllShips = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM ships');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get a ship by id
exports.getShipById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db.query('SELECT * FROM ships WHERE id = ?', [id]);
        if (result.rows.length === 0) return res.status(404).json({ msg: 'Ship not found' });
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Create a new ship
exports.createShip = async (req, res) => {
    try {
        const { name, type, capacity, registry } = req.body;
        const [results] = await db.pool.execute(
            'INSERT INTO ships (name, type, capacity, registry) VALUES (?, ?, ?, ?)',
            [name, type, capacity, registry]
        );
        const [inserted] = await db.pool.execute('SELECT * FROM ships WHERE id = ?', [results.insertId]);
        res.status(201).json(inserted[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update a ship
exports.updateShip = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, type, capacity, registry } = req.body;
        await db.pool.execute(
            'UPDATE ships SET name = ?, type = ?, capacity = ?, registry = ? WHERE id = ?',
            [name, type, capacity, registry, id]
        );
        const [updated] = await db.pool.execute('SELECT * FROM ships WHERE id = ?', [id]);
        if (updated.length === 0) return res.status(404).json({ msg: 'Ship not found' });
        res.status(200).json(updated[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete a ship
exports.deleteShip = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.pool.execute('DELETE FROM ships WHERE id = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ msg: 'Ship not found' });
        res.status(200).json({ msg: 'Ship deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
