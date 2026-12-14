
const mongoose = require("mongoose");

const tcCounterSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: "tc",
    },
    seq: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    versionKey: false,
  }
);

module.exports = mongoose.model("TCCounter", tcCounterSchema);
