import Income from "../models/Income.js";
import Expense from "../models/Expense.js";

export const getDashboard = async (req, res) => {
  try {
    // Get all income and expense records for the logged-in user
    const incomes = await Income.find({ user: req.user.id });
    const expenses = await Expense.find({ user: req.user.id });

    // Calculate total income
    const totalIncome = incomes.reduce(
      (sum, income) => sum + income.amount,
      0
    );

    // Calculate total expense
    const totalExpense = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    // Remaining balance
    const balance = totalIncome - totalExpense;

    res.status(200).json({
      totalIncome,
      totalExpense,
      balance,
      incomeCount: incomes.length,
      expenseCount: expenses.length,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};