const mongoose = require('mongoose');

const policySchema = new mongoose.Schema(
  {
    insured_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'InsuranceProduct',
      required: true,
    },
    agent_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Agent',
      required: true,
    },
    policy_number: {
      type: String,
      required: [true, 'Please provide a policy number'],
      unique: true,
    },
    start_date: {
      type: Date,
      required: true,
    },
    end_date: {
      type: Date,
      required: true,
    },
    premium_amount: {
      type: Number,
      required: [true, 'Please provide a premium amount'],
      min: 0,
    },
    coverage_limit: {
      type: Number,
      required: [true, 'Please provide a coverage limit'],
      min: 0,
    },
    status: {
      type: String,
      required: true,
      enum: ['Active', 'Expired', 'Cancelled', 'Pending'],
      default: 'Active',
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('Policy', policySchema);
