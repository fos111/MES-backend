require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3001;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/telemetry', require('./routes/telemetry'));

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'MES Acquisition ',
    version: '1.0.0',
    endpoints: {
      health: '/telemetry/health',
      latestAll: '/telemetry/latest',
      latestMachine: '/telemetry/latest/:machineId',
      history: '/telemetry/history/:machineId',
      stats: '/telemetry/stats/:machineId'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(` Acquisition  running on port ${PORT}`);
  console.log(` Endpoints available at http://localhost:${PORT}`);
});