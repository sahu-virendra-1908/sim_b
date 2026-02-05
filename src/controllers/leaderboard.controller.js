const User = require("../models/User");

exports.getLeaderboard = async (_, res) => {
  const users = await User.find({ role: "player" }).sort({
    "power.infrastructure": -1,
    "power.economy": -1,
    "power.military": -1
  });
  res.json(users);
};
