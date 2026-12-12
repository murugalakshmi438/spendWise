import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  addExpense,
  getExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expenseController.js";

const router = express.Router();

router.post("/", authMiddleware, addExpense);

router.get("/", authMiddleware, getExpense);

router.put("/:id", authMiddleware, updateExpense);

router.delete("/:id", authMiddleware, deleteExpense);

export default router;