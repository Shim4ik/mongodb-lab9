require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Підключення до бази даних
connectDB();

app.use(express.json());
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});