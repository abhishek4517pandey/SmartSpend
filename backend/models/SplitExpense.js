import mongoose from "mongoose";

const participantSchema = new mongoose.Schema({
  person: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Person",
    required: true
  },
  share: { type: Number, required: true }
});

const splitExpenseSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    description: { type: String, required: true },
    totalAmount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    paidBy: { type: mongoose.Schema.Types.ObjectId, ref: "Person", required: true },
    participants: [participantSchema]
  },
  { timestamps: true }
);

const SplitExpense = mongoose.model("SplitExpense", splitExpenseSchema);

export default SplitExpense;