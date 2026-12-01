
const mongoose = require("mongoose");

const bonafideCounterSchema = new mongoose.Schema({
  _id: {
    type: String,
    default: "bonafide",
  },
  seq: {
    type: Number,
    default: 0,
  },
});

module.exports =
  mongoose.models.BonafideCounter ||
  mongoose.model("BonafideCounter", bonafideCounterSchema);
