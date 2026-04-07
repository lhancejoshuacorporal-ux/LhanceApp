const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Routes
const shipsRoutes = require('./routes/shipsRoutes');
const routesRoutes = require('./routes/routesRoutes');
const schedulesRoutes = require('./routes/schedulesRoutes');

app.use('/api/ships', shipsRoutes);
app.use('/api/routes', routesRoutes);
app.use('/api/schedules', schedulesRoutes);

app.get('/', (req, res) => {
    res.send('Shipping Line API is running');
});

module.exports = app;
