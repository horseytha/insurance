const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema(
  {
    agent_name: {
      type: String,
      required: [true, 'Please provide an agent name'],
      trim: true,
    },
    license_number: {
      type: String,
      required: [true, 'Please provide a license number'],
      unique: true,
    },
    agency: {
      type: String,
      required: true,
    },
    contact_info: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('Agent', agentSchema);
