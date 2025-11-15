const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
require('dotenv').config();

const app = express();
app.use(express.json()); // Middleware to parse JSON requests

app.use('/api/users', userRoutes);

// Connect to the database
connectDB();

module.exports = app;