require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');
const errorHandler = require('./middlewares/errorMiddleware');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/orders', orderRoutes);

// 404 Error
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        data: null
    });
});

// Error Middleware
app.use(errorHandler);

// Server and Database
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});