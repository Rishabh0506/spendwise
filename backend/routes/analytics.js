const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const Budget = require('../models/Budget');

// GET /category-totals
router.get('/category-totals', async (req, res) => {
  try {
    const now = new Date();
    // Default to current month/year if omitted
    const month = req.query.month ? parseInt(req.query.month) - 1 : now.getMonth();
    const year = req.query.year ? parseInt(req.query.year) : now.getFullYear();

    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 0, 23, 59, 59, 999);

    const totals = await Expense.aggregate([
      { $match: { date: { $gte: startDate, $lte: endDate } } },
      { $group: { _id: '$category', totalAmount: { $sum: '$amount' }, count: { $sum: 1 } } }
    ]);

    res.json({ success: true, data: totals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /monthly-trend
router.get('/monthly-trend', async (req, res) => {
  try {
    let months = req.query.months ? parseInt(req.query.months) : 6;
    if (months > 12) months = 12;

    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth() - months + 1, 1);

    const trend = await Expense.aggregate([
      { $match: { date: { $gte: startDate } } },
      {
        $group: {
          _id: { year: { $year: '$date' }, month: { $month: '$date' } },
          totalAmount: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({ success: true, data: trend });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /budget-status
router.get('/budget-status', async (req, res) => {
  try {
    const budgets = await Budget.find();
    
    const status = budgets.map(b => {
      const remaining = b.monthlyLimit - b.currentMonthSpent;
      const percentage = (b.currentMonthSpent / b.monthlyLimit) * 100;
      let alert = null;
      if (percentage >= 100) alert = 'exceeded';
      else if (percentage >= 80) alert = 'warning';

      return {
        category: b.category,
        monthlyLimit: b.monthlyLimit,
        spent: b.currentMonthSpent,
        remaining,
        percentage,
        alert
      };
    });

    res.json({ success: true, data: status });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /insights
router.get('/insights', async (req, res) => {
  try {
    const insights = [];
    const notEnoughDataMsg = "Add more expenses to unlock spending insights.";
    
    // Helper to get start and end dates
    const getMonthRange = (offsetMonths = 0) => {
      const d = new Date();
      return {
        start: new Date(d.getFullYear(), d.getMonth() - offsetMonths, 1),
        end: new Date(d.getFullYear(), d.getMonth() - offsetMonths + 1, 0, 23, 59, 59, 999)
      };
    };

    const currentMonth = getMonthRange(0);
    const lastMonth = getMonthRange(1);

    const currentMonthExpenses = await Expense.find({ date: { $gte: currentMonth.start, $lte: currentMonth.end } });
    const lastMonthExpenses = await Expense.find({ date: { $gte: lastMonth.start, $lte: lastMonth.end } });

    // Insight 1: Weekend vs weekday
    if (currentMonthExpenses.length < 5) {
      if (!insights.includes(notEnoughDataMsg)) insights.push(notEnoughDataMsg);
    } else {
      let weekendTotal = 0, weekendCount = 0;
      let weekdayTotal = 0, weekdayCount = 0;

      currentMonthExpenses.forEach(exp => {
        const day = exp.date.getDay();
        if (day === 0 || day === 6) {
          weekendTotal += exp.amount;
          weekendCount++;
        } else {
          weekdayTotal += exp.amount;
          weekdayCount++;
        }
      });

      const weekendAvg = weekendCount > 0 ? weekendTotal / weekendCount : 0;
      const weekdayAvg = weekdayCount > 0 ? weekdayTotal / weekdayCount : 0;

      if (weekendAvg > weekdayAvg && weekdayAvg > 0) {
        const pct = Math.round(((weekendAvg - weekdayAvg) / weekdayAvg) * 100);
        insights.push(`You spend ${pct}% more on weekends than weekdays.`);
      } else if (weekdayAvg > weekendAvg && weekendAvg > 0) {
        const pct = Math.round(((weekdayAvg - weekendAvg) / weekendAvg) * 100);
        insights.push(`You spend ${pct}% more on weekdays than weekends.`);
      }
    }

    // Insight 2: Highest category
    if (currentMonthExpenses.length < 5) {
      if (!insights.includes(notEnoughDataMsg)) insights.push(notEnoughDataMsg);
    } else {
      const categoryTotals = {};
      currentMonthExpenses.forEach(exp => {
        categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
      });
      let topCategory = null;
      let topAmount = 0;
      for (const [cat, amt] of Object.entries(categoryTotals)) {
        if (amt > topAmount) {
          topAmount = amt;
          topCategory = cat;
        }
      }
      if (topCategory) {
        insights.push(`Your biggest expense category this month is ${topCategory} (₹${topAmount}).`);
      }
    }

    // Insight 3: Month over month
    if (currentMonthExpenses.length < 5 || lastMonthExpenses.length < 5) {
      if (!insights.includes(notEnoughDataMsg)) insights.push(notEnoughDataMsg);
    } else {
      const currentTotal = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
      const lastTotal = lastMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);

      if (lastTotal > 0) {
        if (currentTotal > lastTotal) {
          const pct = Math.round(((currentTotal - lastTotal) / lastTotal) * 100);
          insights.push(`Your spending is up ${pct}% compared to last month.`);
        } else if (currentTotal < lastTotal) {
          const pct = Math.round(((lastTotal - currentTotal) / lastTotal) * 100);
          insights.push(`Your spending is down ${pct}% compared to last month.`);
        }
      }
    }

    res.json({ success: true, data: { insights } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
