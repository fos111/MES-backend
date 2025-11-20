const express = require('express');
const router = express.Router();
const telemetryController = require('../controllers/telemetryController');

// Health check
router.get('/health', telemetryController.healthCheck);

// Get latest telemetry for all machines
router.get('/latest', telemetryController.getLatestTelemetry);

// Get latest telemetry for specific machine
router.get('/latest/:machineId', telemetryController.getLatestTelemetryByMachine);

// Get telemetry history for a machine
router.get('/history/:machineId', telemetryController.getTelemetryHistory);

// Get telemetry statistics for a machine
router.get('/stats/:machineId', telemetryController.getTelemetryStats);

module.exports = router;