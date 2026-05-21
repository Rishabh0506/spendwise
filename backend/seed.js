require('dotenv').config();
const mongoose = require('mongoose');
const Expense = require('./models/Expense');
const Budget = require('./models/Budget');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spendwise';

const resetDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // It ONLY clears existing Expense and Budget documents
    // It resets the DB to an empty state without populating sample data
    await Expense.deleteMany({});
    await Budget.deleteMany({});

    console.log('All Expense and Budget documents have been cleared.');
    process.exit(0);
  } catch (error) {
    console.error('Reset error:', error);
    process.exit(1);
  }
};

resetDatabase();