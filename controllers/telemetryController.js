const telemetryService = require('../services/telemetryService');

const telemetryController = {
  // Get latest telemetry for all machines
  async getLatestTelemetry(req, res) {
    try {
      const latestTelemetry = await telemetryService.getLatestTelemetry();
      res.json({
        success: true,
        data: latestTelemetry,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  },

  // Get latest telemetry for specific machine
  async getLatestTelemetryByMachine(req, res) {
    try {
      const { machineId } = req.params;
      const telemetry = await telemetryService.getLatestTelemetryByMachine(machineId);
      
      if (!telemetry) {
        return res.status(404).json({
          success: false,
          error: `No telemetry data found for machine ${machineId}`
        });
      }

      res.json({
        success: true,
        data: telemetry,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  },

  // Get telemetry history for a machine
  async getTelemetryHistory(req, res) {
    try {
      const { machineId } = req.params;
      const { limit, startDate, endDate } = req.query;

      const history = await telemetryService.getTelemetryHistory(
        machineId, 
        limit, 
        startDate, 
        endDate
      );

      res.json({
        success: true,
        data: history,
        count: history.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  },

  // Get telemetry statistics
  async getTelemetryStats(req, res) {
    try {
      const { machineId } = req.params;
      const { hours } = req.query;

      const stats = await telemetryService.getTelemetryStats(machineId, hours);

      res.json({
        success: true,
        data: stats,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  },

  // Health check endpoint
  async healthCheck(req, res) {
    res.json({
      success: true,
      service: 'Acquisition Microservice',
      status: 'Operational',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  }
};

module.exports = telemetryController;