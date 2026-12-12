import Income from "../models/Income.js";

const getIncomeInput = (body, { partial = false } = {}) => {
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
    return { error: "At least one income field must be provided" };
  }

  return { data };
};

const handleIncomeError = (res, error) => {
  const status = ["ValidationError", "CastError"].includes(error.name) ? 400 : 500;
  return res.status(status).json({ message: error.message });
};

// =============================
// Add Income
// =============================
export const addIncome = async (req, res) => {
  try {
    const { data, error } = getIncomeInput(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const income = await Income.create({
      user: req.user.id,
      ...data,
    });

    res.status(201).json({
      message: "Income Added Successfully",
      income,
    });
  } catch (error) {
    return handleIncomeError(res, error);
  }
};

// =============================
// Get All Income
// =============================
export const getIncome = async (req, res) => {
  try {
    const income = await Income.find({
      user: req.user.id,
    }).sort({ date: -1 });

    res.status(200).json(income);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =============================
// Update Income
// =============================
export const updateIncome = async (req, res) => {
  try {
    const { data, error } = getIncomeInput(req.body, { partial: true });
    if (error) {
      return res.status(400).json({ message: error });
    }

    const income = await Income.findOneAndUpdate(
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

    if (!income) {
      return res.status(404).json({
        message: "Income Not Found",
      });
    }

    res.status(200).json({
      message: "Income Updated Successfully",
      income,
    });
  } catch (error) {
    return handleIncomeError(res, error);
  }
};

// =============================
// Delete Income
// =============================
export const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!income) {
      return res.status(404).json({
        message: "Income Not Found",
      });
    }

    res.status(200).json({
      message: "Income Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};