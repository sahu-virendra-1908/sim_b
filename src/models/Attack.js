const mongoose = require("mongoose");

const attackSchema = new mongoose.Schema({
  attacker: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  defender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: {
    type: String,
    enum: ["PENDING", "SUCCESS", "FAILED"],
    default: "PENDING"
  },
  expiresAt: Date,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Attack", attackSchema);
