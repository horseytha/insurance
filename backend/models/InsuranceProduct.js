const mongoose = require('mongoose');

const insuranceProductSchema = new mongoose.Schema(
  {
    product_name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true,
    },
    coverage_type: {
      type: String,
      required: true,
      enum: ['Auto', 'Home', 'Health', 'Life', 'Travel'],
    },
    description: {
      type: String,
      required: true,
    },
    coverage_details: {
      type: String,
      required: true,
    },
    risk_level: {
      type: String,
      required: true,
      enum: ['Low', 'Medium', 'High'],
    },
    base_premium_rate: {
      type: Number,
      required: [true, 'Please provide a base premium rate'],
      min: 0,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('InsuranceProduct', insuranceProductSchema);
