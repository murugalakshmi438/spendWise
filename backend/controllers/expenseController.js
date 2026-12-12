import Expense from "../models/Expense.js";

const getExpenseInput = (body, { partial = false } = {}) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be an object" };
  }

  const allowedFields = ["amount", "category", "description", "date"];
  if (Object.keys(body).some((field) => !allowedFields.includes(field))) {
    return { error: "Only amount, category, description, and date are allowed" };
  }

  if (Object.prototype.hasOwnProperty.call(body, "amount")) {
    const amount = body.amount;
    if (
      !["number", "string"].includes(typeof amount) ||
      (typeof amount === "string" && amount.trim() === "") ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return { error: "Amount must be a finite number greater than zero" };
    }
  }

  if (
    Object.prototype.hasOwnProperty.call(body, "category") &&
    (typeof body.category !== "string" || body.category.trim() === "")
  ) {
    return { error: "Category must be a non-empty string" };
  }

  const data = Object.fromEntries(
    allowedFields
      .filter((field) => Object.prototype.hasOwnProperty.call(body, field))
      .map((field) => [field, body[field]])
  );

  if (partial && Object.keys(data).length === 0) {
    return { error: "At least one expense field must be provided" };
  }

  return { data };
};

const handleExpenseError = (res, error) => {
  const status = ["ValidationError", "CastError"].includes(error.name) ? 400 : 500;
  return res.status(status).json({ message: error.message });
};

export const addExpense = async (req, res) => {
  try {
    const { data, error } = getExpenseInput(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const expense = await Expense.create({
      user: req.user.id,
      ...data,
    });

    res.status(201).json({
      message: "Expense Added Successfully",
      expense,
    });
  } catch (error) {
    return handleExpenseError(res, error);
  }
};

// =========================
// Get All Expenses
// =========================
export const getExpense = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.id,
    }).sort({ date: -1 });

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =========================
// Update Expense
// =========================
export const updateExpense = async (req, res) => {
  try {
    const { data, error } = getExpenseInput(req.body, { partial: true });
    if (error) {
      return res.status(400).json({ message: error });
    }

    const expense = await Expense.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!expense) {
      return res.status(404).json({
        message: "Expense Not Found",
      });
    }

    res.status(200).json({
      message: "Expense Updated Successfully",
      expense,
    });
  } catch (error) {
    return handleExpenseError(res, error);
  }
};



export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({
        message: "Expense Not Found",
      });
    }

    res.status(200).json({
      message: "Expense Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};