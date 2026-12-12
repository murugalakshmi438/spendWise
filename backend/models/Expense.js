import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      validate: {
        validator: (amount) => Number.isFinite(amount) && amount > 0,
        message: "Amount must be a finite number greater than zero",
      },
    },

    category: {
      type: String,
      required: true,
      trim: true,
      minlength: [1, "Category cannot be empty"],
    },

    description: {
      type: String,
      default: "",
    },

    date: {
      type: Date,
      default: Date.now,
      required: true,
      validate: {
        validator: (date) => date instanceof Date && Number.isFinite(date.getTime()),
        message: "Date must be valid",
      },
    },
  },
  {
    timestamps: true,
  }
);

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;