import mongoose from "mongoose";

const categoryBudgetSchema = new mongoose.Schema({
  category: String,
  amount: Number
});

const budgetSchema = new mongoose.Schema(
  {
    month: Number, // 1-12
    year: Number,
    totalBudget: Number,
    categoryBudgets: [categoryBudgetSchema]
  },
  { timestamps: true }
);

// Simplest approach: one active budget (latest)
const Budget = mongoose.model("Budget", budgetSchema);

export default Budget;