// routes/expenseRoutes.js

const express = require("express");
const router = express.Router();
const expenseController = require("../controllers/expenseController");
const auth = require("../middleware/auth");

// All expense routes now require authentication
router.post("/", auth, expenseController.addExpense);
router.get("/", auth, expenseController.getExpenses);
router.get("/summary", auth, expenseController.getSummary);

module.exports = router;
