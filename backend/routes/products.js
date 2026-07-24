const express = require('express');
const router = express.Router();
const InsuranceProduct = require('../models/InsuranceProduct');
const { protect } = require('../middleware/auth');

// Get all products
router.get('/', async (req, res, next) => {
  try {
    const products = await InsuranceProduct.find();
    res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
});

// Get product by ID
router.get('/:id', async (req, res, next) => {
  try {
    const product = await InsuranceProduct.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// Create product (admin only)
router.post('/', protect, async (req, res, next) => {
  try {
    const product = await InsuranceProduct.create(req.body);
    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// Update product (admin only)
router.put('/:id', protect, async (req, res, next) => {
  try {
    let product = await InsuranceProduct.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    product = await InsuranceProduct.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
});

// Delete product (admin only)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const product = await InsuranceProduct.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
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
