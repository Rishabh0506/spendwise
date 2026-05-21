require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const cron = require('node-cron');
const Budget = require('./models/Budget');

const expenseRoutes = require('./routes/expenses');
const budgetRoutes = require('./routes/budgets');
const analyticsRoutes = require('./routes/analytics');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/expenses', expenseRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SpendWise API running' });
});

// Cron job to reset budgets on the 1st of every month at midnight
cron.schedule('0 0 1 * *', async () => {
  try {
    console.log('Running monthly budget reset cron job...');
    const result = await Budget.updateMany({}, { $set: { currentMonthSpent: 0 } });
    console.log(`Successfully reset currentMonthSpent for ${result.modifiedCount} budgets.`);
  } catch (error) {
    console.error('Error resetting budgets:', error);
  }
});

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spendwise';
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
