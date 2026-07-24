const express = require('express');
const router = express.Router();
const Agent = require('../models/Agent');
const { protect } = require('../middleware/auth');

// Get all agents
router.get('/', async (req, res, next) => {
  try {
    const agents = await Agent.find();
    res.json({
      success: true,
      count: agents.length,
      data: agents,
    });
  } catch (error) {
    next(error);
  }
});

// Get agent by ID
router.get('/:id', async (req, res, next) => {
  try {
    const agent = await Agent.findById(req.params.id);
    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found',
      });
    }
    res.json({
      success: true,
      data: agent,
    });
  } catch (error) {
    next(error);
  }
});

// Create agent (admin only)
router.post('/', protect, async (req, res, next) => {
  try {
    const agent = await Agent.create(req.body);
    res.status(201).json({
      success: true,
      data: agent,
    });
  } catch (error) {
    next(error);
  }
});

// Update agent (admin only)
router.put('/:id', protect, async (req, res, next) => {
  try {
    let agent = await Agent.findById(req.params.id);
    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found',
      });
    }

    agent = await Agent.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      data: agent,
    });
  } catch (error) {
    next(error);
  }
});

// Delete agent (admin only)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const agent = await Agent.findByIdAndDelete(req.params.id);
    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found',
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
