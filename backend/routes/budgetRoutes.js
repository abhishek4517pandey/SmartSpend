import express from "express";
import Budget from "../models/Budget.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const budget = await Budget.findOne({ user: req.userId }).sort({
      createdAt: -1
    });
    res.json(budget);
  } catch (err) {
    console.error("Error fetching budget:", err);
    res.status(500).json({ message: "Error fetching budget" });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { month, year, totalBudget, categoryBudgets } = req.body;
    const budget = new Budget({
      user: req.userId,
      month,
      year,
      totalBudget,
      categoryBudgets
    });
    const saved = await budget.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error saving budget:", err);
    res.status(400).json({ message: "Error saving budget" });
  }
});

export default router;