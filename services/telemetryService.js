const Telemetry = require('../models/Telemetry');

class TelemetryService {
  // Get latest telemetry for all machines
  async getLatestTelemetry() {
    try {
      const latestTelemetry = await Telemetry.aggregate([
        {
          $sort: { 'payload.timestamp': -1 }
        },
        {
          $group: {
            _id: '$payload.machineId',
            latestData: { $first: '$$ROOT' }
          }
        },
        {
          $replaceRoot: { newRoot: '$latestData' }
        },
        {
          $project: {
            _id: 1,
            payload: 1,
            topic: 1,
            createdAt: 1
          }
        }
      ]);

      return latestTelemetry;
    } catch (error) {
      throw new Error(`Error fetching latest telemetry: ${error.message}`);
    }
  }

  // Get latest telemetry for specific machine
  async getLatestTelemetryByMachine(machineId) {
    try {
      const latestTelemetry = await Telemetry.findOne(
        { 'payload.machineId': machineId },
        {},
        { sort: { 'payload.timestamp': -1 } }
      );

      return latestTelemetry;
    } catch (error) {
      throw new Error(`Error fetching telemetry for machine ${machineId}: ${error.message}`);
    }
  }

  // Get telemetry history for a machine with pagination
  async getTelemetryHistory(machineId, limit = 100, startDate, endDate) {
    try {
      let query = { 'payload.machineId': machineId };
      
      // Add date range filter if provided
      if (startDate && endDate) {
        query['payload.timestamp'] = {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        };
      }

      const history = await Telemetry.find(query)
        .sort({ 'payload.timestamp': -1 })
        .limit(parseInt(limit))
        .select('payload topic createdAt');

      return history;
    } catch (error) {
      throw new Error(`Error fetching telemetry history: ${error.message}`);
    }
  }

  // Get telemetry statistics for a machine
  async getTelemetryStats(machineId, hours = 24) {
    try {
      const startTime = new Date(Date.now() - hours * 60 * 60 * 1000);
      
      const stats = await Telemetry.aggregate([
        {
          $match: {
            'payload.machineId': machineId,
            'payload.timestamp': { $gte: startTime }
          }
        },
        {
          $group: {
            _id: '$payload.machineId',
            avgTemperature: { $avg: '$payload.temperature' },
            maxTemperature: { $max: '$payload.temperature' },
            minTemperature: { $min: '$payload.temperature' },
            avgVibration: { $avg: '$payload.vibration' },
            maxVibration: { $max: '$payload.vibration' },
            avgSpeed: { $avg: '$payload.speed' },
            totalCount: { $sum: '$payload.count' },
            recordCount: { $sum: 1 }
          }
        }
      ]);

      return stats[0] || null;
    } catch (error) {
      throw new Error(`Error calculating telemetry stats: ${error.message}`);
    }
  }
}

module.exports = new TelemetryService();