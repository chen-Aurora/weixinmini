const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const { connectRedis } = require('./config/redis');
const errorHandler = require('./middlewares/errorHandler');

const medicineRoutes = require('./routes/medicine');
const historyRoutes = require('./routes/history');
const favoriteRoutes = require('./routes/favorite');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();
connectRedis();

app.use('/api/medicine', medicineRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/favorite', favoriteRoutes);

app.use(errorHandler);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
