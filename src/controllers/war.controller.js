const User = require("../models/User");
const Attack = require("../models/Attack");
const WarZone = require("../models/WarZone");
const { resolveWar } = require("../utils/warEngine");
const C = require("../config/constants");

exports.attack = async (req, res) => {
  const war = await WarZone.findOne({ isActive: true });
  if (!war) return res.status(400).json({ message: "War zone inactive" });

  const attacker = await User.findOne({ firebaseUid: req.firebaseUid });
  const defender = await User.findOne({ username: req.body.username });

  if (attacker.attacksDone >= C.MAX_ATTACKS_PER_PLAYER)
    return res.status(400).json({ message: "Attack limit reached" });

  const attack = await Attack.create({
    attacker: attacker._id,
    defender: defender._id,
    expiresAt: Date.now() + C.DEFENSE_TIME_MS
  });

  attacker.attacksDone++;
  defender.attackedCount++;

  await attacker.save();
  await defender.save();

  setTimeout(async () => {
    const a = await Attack.findById(attack._id);
    if (a.status !== "PENDING") return;

    const result = resolveWar(attacker, defender);
    a.status = result === "ATTACKER" ? "SUCCESS" : "FAILED";
    await attacker.save();
    await defender.save();
    await a.save();
  }, C.DEFENSE_TIME_MS);

  res.json({ attackId: attack._id });
};
