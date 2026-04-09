import express from "express";
import Person from "../models/Person.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const people = await Person.find({ user: req.userId }).sort({ createdAt: 1 });
    res.json(people);
  } catch (err) {
    console.error("Error fetching people:", err);
    res.status(500).json({ message: "Error fetching people" });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { name, email, phone, note } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });

    const person = new Person({
      user: req.userId,
      name,
      email,
      phone,
      note
    });
    const saved = await person.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating person:", err);
    res.status(400).json({ message: "Error creating person" });
  }
});

export default router;