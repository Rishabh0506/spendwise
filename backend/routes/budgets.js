const express = require('express');
const router = express.Router();
const Budget = require('../models/Budget');

// GET all budgets
router.get('/', async (req, res) => {
  try {
    const budgets = await Budget.find().sort({ category: 1 });
    res.json({ success: true, data: budgets });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST upsert budget
router.post('/', async (req, res) => {
  try {
    const { category, monthlyLimit } = req.body;
    
    // Find if it exists
    let budget = await Budget.findOne({ category });
    if (budget) {
      budget.monthlyLimit = monthlyLimit;
      await budget.save();
    } else {
      budget = await Budget.create({ category, monthlyLimit });
    }
    
    res.json({ success: true, data: budget });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE budget
router.delete('/:id', async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);
    if (!budget) {
      return res.status(404).json({ success: false, message: 'Budget not found' });
    }
    await budget.deleteOne();
    res.json({ success: true, message: 'Budget deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
