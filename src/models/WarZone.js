const mongoose = require("mongoose");

const warZoneSchema = new mongoose.Schema({
  isActive: Boolean,
  startTime: Date,
  endTime: Date
});

module.exports = mongoose.model("WarZone", warZoneSchema);
