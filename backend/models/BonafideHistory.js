
const mongoose = require("mongoose");

const bonafideHistorySchema = new mongoose.Schema(
  {
    enrollmentNo: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    serialNo: {
      type: String,
      default: "",
    },
    generatedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    studentSnapshot: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.BonafideHistory ||
  mongoose.model("BonafideHistory", bonafideHistorySchema);
