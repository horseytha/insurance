const express = require('express');
const router = express.Router();
const Policy = require('../models/Policy');
const { protect } = require('../middleware/auth');

// Get all policies
router.get('/', protect, async (req, res, next) => {
  try {
    const policies = await Policy.find()
      .populate('insured_id')
      .populate('product_id')
      .populate('agent_id');
    res.json({
      success: true,
      count: policies.length,
      data: policies,
    });
  } catch (error) {
    next(error);
  }
});

// Get policy by ID
router.get('/:id', protect, async (req, res, next) => {
  try {
    const policy = await Policy.findById(req.params.id)
      .populate('insured_id')
      .populate('product_id')
      .populate('agent_id');
    if (!policy) {
      return res.status(404).json({
        success: false,
        message: 'Policy not found',
      });
    }
    res.json({
      success: true,
      data: policy,
    });
  } catch (error) {
    next(error);
  }
});

// Create policy
router.post('/', protect, async (req, res, next) => {
  try {
    const policy = await Policy.create(req.body);
    const populatedPolicy = await policy.populate('insured_id').populate('product_id').populate('agent_id');
    res.status(201).json({
      success: true,
      data: populatedPolicy,
    });
  } catch (error) {
    next(error);
  }
});

// Update policy
router.put('/:id', protect, async (req, res, next) => {
  try {
    let policy = await Policy.findById(req.params.id);
    if (!policy) {
      return res.status(404).json({
        success: false,
        message: 'Policy not found',
      });
    }

    policy = await Policy.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('insured_id').populate('product_id').populate('agent_id');

    res.json({
      success: true,
      data: policy,
    });
  } catch (error) {
    next(error);
  }
});

// Delete policy
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const policy = await Policy.findByIdAndDelete(req.params.id);
    if (!policy) {
      return res.status(404).json({
        success: false,
        message: 'Policy not found',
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
