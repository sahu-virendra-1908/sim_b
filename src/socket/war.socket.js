const User = require("../models/User");
const Attack = require("../models/Attack");
const { resolveWar } = require("../utils/warEngine");

module.exports = (io) => {

  io.on("connection", (socket) => {
    console.log("🟢 Socket connected:", socket.id);

    // 🔐 register user with uid
    socket.on("REGISTER", async ({ firebaseUid }) => {
      socket.firebaseUid = firebaseUid;
      console.log("User registered:", firebaseUid);
    });

    // ⚔️ ATTACK EVENT
    socket.on("ATTACK", async ({ attackerUid, defenderUsername }) => {
      const attacker = await User.findOne({ firebaseUid: attackerUid });
      const defender = await User.findOne({ username: defenderUsername });

      if (!attacker || !defender) return;

      const attack = await Attack.create({
        attacker: attacker._id,
        defender: defender._id,
        expiresAt: Date.now() + 5 * 60 * 1000
      });

      // notify defender
      io.emit("ATTACK_ALERT", {
        defender: defender.username,
        attacker: attacker.username,
        attackId: attack._id
      });

      // ⏱️ auto resolve after 5 min
      setTimeout(async () => {
        const freshAttack = await Attack.findById(attack._id);
        if (freshAttack.status !== "PENDING") return;

        const result = resolveWar(attacker, defender);
        freshAttack.status =
          result === "ATTACKER" ? "SUCCESS" : "FAILED";

        await attacker.save();
        await defender.save();
        await freshAttack.save();

        io.emit("ATTACK_RESULT", {
          attacker: attacker.username,
          defender: defender.username,
          result
        });
      }, 5 * 60 * 1000);
    });

    // 🛡️ DEFENCE / HELP
    socket.on("DEFEND", async ({ attackId, helperUid }) => {
      const attack = await Attack.findById(attackId)
        .populate("attacker")
        .populate("defender");

      const helper = await User.findOne({ firebaseUid: helperUid });

      if (!attack || !helper) return;

      const result = resolveWar(
        attack.attacker,
        attack.defender,
        helper.power.military
      );

      attack.status = "FAILED";

      await attack.attacker.save();
      await attack.defender.save();
      await attack.save();

      io.emit("DEFENCE_SUCCESS", {
        helper: helper.username,
        defender: attack.defender.username,
        result
      });
    });

    socket.on("disconnect", () => {
      console.log("🔴 Socket disconnected:", socket.id);
    });
  });
};
