import mongoose from "mongoose";

const personSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    email: String,
    phone: String,
    note: String
  },
  { timestamps: true }
);

const Person = mongoose.model("Person", personSchema);

export default Person;