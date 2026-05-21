const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const Budget = require('../models/Budget');

// GET all expenses
router.get('/', async (req, res) => {
  try {
    const { category, startDate, endDate, limit } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    let query = Expense.find(filter).sort({ date: -1 });
    if (limit) {
      query = query.limit(parseInt(limit, 10));
    }

    const expenses = await query;
    res.json({ success: true, data: expenses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST create expense
router.post('/', async (req, res) => {
  try {
    const expense = await Expense.create(req.body);
    
    // Update budget
    const budget = await Budget.findOne({ category: expense.category });
    if (budget) {
      budget.currentMonthSpent += expense.amount;
      await budget.save();
    }
    
    res.json({ success: true, data: expense });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT update expense
router.put('/:id', async (req, res) => {
  try {
    const oldExpense = await Expense.findById(req.params.id);
    if (!oldExpense) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }

    const updatedExpense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (oldExpense.category !== updatedExpense.category) {
      // Deduct from old budget
      const oldBudget = await Budget.findOne({ category: oldExpense.category });
      if (oldBudget) {
        oldBudget.currentMonthSpent -= oldExpense.amount;
        if (oldBudget.currentMonthSpent < 0) oldBudget.currentMonthSpent = 0;
        await oldBudget.save();
      }
      // Add to new budget
      const newBudget = await Budget.findOne({ category: updatedExpense.category });
      if (newBudget) {
        newBudget.currentMonthSpent += updatedExpense.amount;
        await newBudget.save();
      }
    } else if (oldExpense.amount !== updatedExpense.amount) {
      // Update same budget
      const budget = await Budget.findOne({ category: updatedExpense.category });
      if (budget) {
        budget.currentMonthSpent += (updatedExpense.amount - oldExpense.amount);
        if (budget.currentMonthSpent < 0) budget.currentMonthSpent = 0;
        await budget.save();
      }
    }

    res.json({ success: true, data: updatedExpense });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE expense
router.delete('/:id', async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }

    await expense.deleteOne();

    // Deduct from budget
    const budget = await Budget.findOne({ category: expense.category });
    if (budget) {
      budget.currentMonthSpent -= expense.amount;
      if (budget.currentMonthSpent < 0) budget.currentMonthSpent = 0;
      await budget.save();
    }

    res.json({ success: true, message: 'Expense deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
