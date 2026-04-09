import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";
import personRoutes from "./routes/personRoutes.js";
import splitRoutes from "./routes/splitRoutes.js";
import ocrRoutes from "./routes/ocrRoutes.js";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: true, // reflect request origin
    credentials: false
  })
);
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("SmartSpend API running");
});

app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/people", personRoutes);
app.use("/api/split-expenses", splitRoutes);
app.use("/api/ocr", ocrRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));