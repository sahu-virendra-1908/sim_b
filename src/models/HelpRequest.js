const mongoose = require("mongoose");

const helpSchema = new mongoose.Schema({
  attack: { type: mongoose.Schema.Types.ObjectId, ref: "Attack" },
  helper: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("HelpRequest", helpSchema);
