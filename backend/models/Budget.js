import mongoose from "mongoose";

const categoryBudgetSchema = new mongoose.Schema({
  category: String,
  amount: Number
});

const budgetSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    month: Number,
    year: Number,
    totalBudget: Number,
    categoryBudgets: [categoryBudgetSchema]
  },
  { timestamps: true }
);

const Budget = mongoose.model("Budget", budgetSchema);

export default Budget;