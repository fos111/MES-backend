const mongoose = require('mongoose');

const telemetrySchema = new mongoose.Schema({
  payload: {
    machineId: {
      type: String,
      required: true,
      index: true
    },
    temperature: {
      type: Number,
      required: true
    },
    vibration: {
      type: Number,
      required: true
    },
    speed: {
      type: Number,
      required: true
    },
    count: {
      type: Number,
      required: true
    },
    timestamp: {
      type: Date,
      required: true,
      index: true
    }
  },
  topic: {
    type: String,
    required: true
  },
  msgid: {
    type: String
  }
}, {
  timestamps: true,
  collection: 'telemetry_data'  // ← This matches your collection
});

// Compound index for efficient queries
telemetrySchema.index({ 'payload.machineId': 1, 'payload.timestamp': -1 });

module.exports = mongoose.model('Telemetry', telemetrySchema, 'telemetry_data');