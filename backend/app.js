const express = require('express');
const config = require('./src/config/config');
// const corsMiddleware = require('./src/middlewares/cors.middleware');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(corsMiddleware);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        environment: process.env.NODE_ENV,
        baseUrl: config.baseUrl
    });
});

// Routes will be added here
app.use('/api', (req, res) => {
    res.json({
        message: 'API is working',
        environment: process.env.NODE_ENV,
        baseUrl: config.baseUrl
    });
});

// Start server
app.listen(config.port, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on ${config.baseUrl}`);
});