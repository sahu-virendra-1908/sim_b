const User = require("../models/User");

/**
 * ECONOMY -> MILITARY CONVERSION
 * Rule:
 * 2 economy = 1 military
 */
exports.convertEconomyToMilitary = async (req, res) => {
  const { amount } = req.body; // economy amount

  const user = await User.findOne({ firebaseUid: req.firebaseUid });

  if (amount <= 0)
    return res.status(400).json({ message: "Invalid amount" });

  if (user.power.economy < amount)
    return res.status(400).json({ message: "Not enough economy" });

  user.power.economy -= amount;
  user.power.military += Math.floor(amount / 2);

  await user.save();

  res.json({
    message: "Economy converted to military",
    power: user.power
  });
};

/**
 * ECONOMY -> INFRASTRUCTURE
 * Rule:
 * 3 economy = 1 infrastructure
 */
exports.buildInfrastructure = async (req, res) => {
  const { amount } = req.body;

  const user = await User.findOne({ firebaseUid: req.firebaseUid });

  if (user.power.economy < amount)
    return res.status(400).json({ message: "Not enough economy" });

  user.power.economy -= amount;
  user.power.infrastructure += Math.floor(amount / 3);

  await user.save();

  res.json({
    message: "Infrastructure upgraded",
    power: user.power
  });
};

/**
 * HEALTH UPGRADE
 * Rule:
 * economy cost = health * 2
 */
exports.upgradeHealth = async (req, res) => {
  const { units } = req.body;

  const user = await User.findOne({ firebaseUid: req.firebaseUid });
  const cost = units * 2;

  if (user.power.economy < cost)
    return res.status(400).json({ message: "Not enough economy" });

  user.power.economy -= cost;
  user.power.health += units;

  await user.save();

  res.json({
    message: "Health upgraded",
    power: user.power
  });
};

/**
 * FETCH PLAYER POWER (DASHBOARD)
 */
exports.getMyPower = async (req, res) => {
  const user = await User.findOne({ firebaseUid: req.firebaseUid });
  res.json(user.power);
};

/**
 * ADMIN ONLY – ADJUST POWER
 */
exports.adminAdjustPower = async (req, res) => {
  const { userId, power } = req.body;

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  Object.keys(power).forEach(key => {
    user.power[key] += power[key];
    if (user.power[key] < 0) user.power[key] = 0;
  });

  await user.save();

  res.json({
    message: "Power adjusted",
    power: user.power
  });
};
