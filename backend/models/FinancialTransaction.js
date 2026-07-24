const mongoose = require('mongoose');

const financialTransactionSchema = new mongoose.Schema(
  {
    policy_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Policy',
    },
    claim_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Claim',
    },
    transaction_type: {
      type: String,
      required: true,
      enum: ['Premium Payment', 'Claim Payout', 'Refund'],
    },
    amount: {
      type: Number,
      required: [true, 'Please provide an amount'],
      min: 0,
    },
    method: {
      type: String,
      required: true,
      enum: ['Credit Card', 'Bank Transfer', 'Check'],
    },
    description: {
      type: String,
      required: true,
    },
    transaction_status: {
      type: String,
      required: true,
      enum: ['Pending', 'Completed', 'Failed'],
      default: 'Pending',
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }
);

module.exports = mongoose.model('FinancialTransaction', financialTransactionSchema);
