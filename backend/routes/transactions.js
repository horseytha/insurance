const express = require('express');
const router = express.Router();
const FinancialTransaction = require('../models/FinancialTransaction');
const { protect } = require('../middleware/auth');

// Get all transactions
router.get('/', protect, async (req, res, next) => {
  try {
    const transactions = await FinancialTransaction.find()
      .populate('policy_id')
      .populate('claim_id');
    res.json({
      success: true,
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    next(error);
  }
});

// Get transaction by ID
router.get('/:id', protect, async (req, res, next) => {
  try {
    const transaction = await FinancialTransaction.findById(req.params.id)
      .populate('policy_id')
      .populate('claim_id');
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }
    res.json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
});

// Create transaction
router.post('/', protect, async (req, res, next) => {
  try {
    const transaction = await FinancialTransaction.create(req.body);
    const populatedTransaction = await transaction.populate('policy_id').populate('claim_id');
    res.status(201).json({
      success: true,
      data: populatedTransaction,
    });
  } catch (error) {
    next(error);
  }
});

// Update transaction
router.put('/:id', protect, async (req, res, next) => {
  try {
    let transaction = await FinancialTransaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    transaction = await FinancialTransaction.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('policy_id').populate('claim_id');

    res.json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
});

// Delete transaction
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const transaction = await FinancialTransaction.findByIdAndDelete(req.params.id);
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }
    res.json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
