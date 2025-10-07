// controllers/expenseController.js

const Expense = require("../models/Expense");
const mongoose = require("mongoose"); // Import mongoose to access ObjectId

// Add a new expense
exports.addExpense = async (req, res) => {
  try {
    const newExpense = new Expense({
      ...req.body,
      user: req.user.id,
    });
    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all expenses for the authenticated user
exports.getExpenses = async (req, res) => {
  try {
    const { category, from, to } = req.query;
    let filter = { user: req.user.id };

    if (category) {
      filter.category = category;
    }

    if (from && to) {
      filter.date = {
        $gte: new Date(from),
        $lte: new Date(to),
      };
    } else if (from) {
      filter.date = { $gte: new Date(from) };
    } else if (to) {
      filter.date = { $lte: new Date(to) };
    }

    const expenses = await Expense.find(filter).sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get summary of expenses by category for the authenticated user
exports.getSummary = async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      {
        // Use a mongoose ObjectId for the $match stage
        $match: { user: new mongoose.Types.ObjectId(req.user.id) },
      },
      {
        $group: {
          _id: "$category",
          totalAmount: { $sum: "$amount" },
        },
      },
    ]);
    res.status(200).json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
