const express = require('express');
const router = express.Router();
const Claim = require('../models/Claim');
const { protect } = require('../middleware/auth');

// Get all claims
router.get('/', protect, async (req, res, next) => {
  try {
    const claims = await Claim.find().populate('policy_id');
    res.json({
      success: true,
      count: claims.length,
      data: claims,
    });
  } catch (error) {
    next(error);
  }
});

// Get claim by ID
router.get('/:id', protect, async (req, res, next) => {
  try {
    const claim = await Claim.findById(req.params.id).populate('policy_id');
    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found',
      });
    }
    res.json({
      success: true,
      data: claim,
    });
  } catch (error) {
    next(error);
  }
});

// Create claim
router.post('/', protect, async (req, res, next) => {
  try {
    const claim = await Claim.create(req.body);
    const populatedClaim = await claim.populate('policy_id');
    res.status(201).json({
      success: true,
      data: populatedClaim,
    });
  } catch (error) {
    next(error);
  }
});

// Update claim
router.put('/:id', protect, async (req, res, next) => {
  try {
    let claim = await Claim.findById(req.params.id);
    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found',
      });
    }

    claim = await Claim.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('policy_id');

    res.json({
      success: true,
      data: claim,
    });
  } catch (error) {
    next(error);
  }
});

// Delete claim
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const claim = await Claim.findByIdAndDelete(req.params.id);
    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found',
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
