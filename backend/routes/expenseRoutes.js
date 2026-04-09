import express from "express";
import Expense from "../models/Expense.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * GET /api/expenses
 * Get all expenses for the logged-in user
 */
router.get("/", auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    console.error("Error fetching expenses:", err);
    res.status(500).json({ message: "Error fetching expenses" });
  }
});

/**
 * POST /api/expenses
 * Create a new expense for the logged-in user
 */
router.post("/", auth, async (req, res) => {
  try {
    const { amount, category, date, paymentMethod, description, tags } = req.body;

    if (!amount || !category) {
      return res.status(400).json({ message: "Amount and category are required" });
    }

    const expense = new Expense({
      user: req.userId,
      amount,
      category,
      date,
      paymentMethod,
      description,
      tags
    });

    const saved = await expense.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating expense:", err);
    res.status(400).json({ message: "Error creating expense" });
  }
});

/**
 * DELETE /api/expenses/:id
 * Delete a specific expense belonging to the logged-in user
 */
router.delete("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Expense.findOneAndDelete({
      _id: id,
      user: req.userId
    });

    if (!deleted) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted", id });
  } catch (err) {
    console.error("Error deleting expense:", err);
    res.status(500).json({ message: "Error deleting expense" });
  }
});

export default router;