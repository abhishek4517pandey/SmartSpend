import express from "express";
import SplitExpense from "../models/SplitExpense.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all split expenses
router.get("/", auth, async (req, res) => {
  try {
    const splits = await SplitExpense.find({ user: req.userId })
      .populate("paidBy")
      .populate("participants.person")
      .sort({ date: -1 });
    res.json(splits);
  } catch (err) {
    console.error("Error fetching split expenses:", err);
    res
      .status(500)
      .json({ message: "Error fetching split expenses", error: err.message });
  }
});

// POST create split expense
router.post("/", auth, async (req, res) => {
  try {
    const { description, totalAmount, date, paidById, participantIds } = req.body;

    if (!description || !totalAmount || !paidById || !participantIds?.length) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // make sure payer is part of participants
    const uniqueIds = Array.from(new Set(participantIds));
    if (!uniqueIds.includes(paidById)) uniqueIds.push(paidById);

    const amount = Number(totalAmount);
    const peopleCount = uniqueIds.length;
    const share = amount / peopleCount;

    const participants = uniqueIds.map((id) => ({
      person: id,
      share
    }));

    const split = new SplitExpense({
      user: req.userId,
      description,
      totalAmount: amount,
      date: date || new Date(),
      paidBy: paidById,
      participants
    });

    const saved = await split.save();

    // populate references in two steps
    await saved.populate("paidBy");
    await saved.populate("participants.person");

    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating split expense:", err);
    res
      .status(400)
      .json({ message: "Error creating split expense", error: err.message });
  }
});

export default router;