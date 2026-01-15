import mongoose from "mongoose";

const splitSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

const transactionSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    transactionType: {
      type: String,
      enum: ["equal", "exact", "percentage"],
      required: true,
    },
    description: {
      type: String,
    },
    split: [splitSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
