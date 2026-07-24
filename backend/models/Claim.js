const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    policy_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Policy',
      required: true,
    },
    claim_number: {
      type: String,
      required: [true, 'Please provide a claim number'],
      unique: true,
    },
    date_filed: {
      type: Date,
      required: true,
      default: Date.now,
    },
    date_of_loss: {
      type: Date,
      required: true,
    },
    loss_type: {
      type: String,
      required: true,
      enum: ['Accidental', 'Theft', 'Natural Disaster', 'Medical', 'Other'],
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ['Pending', 'Approved', 'Denied', 'Paid'],
      default: 'Pending',
    },
    claimed_amount: {
      type: Number,
      required: [true, 'Please provide a claimed amount'],
      min: 0,
    },
    approved_amount: {
      type: Number,
      min: 0,
      default: 0,
    },
    adjuster_notes: {
      type: String,
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

module.exports = mongoose.model('Claim', claimSchema);
