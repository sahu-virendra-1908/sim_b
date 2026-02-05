exports.resolveWar = (attacker, defender, helperPower = 0) => {
  const defenderTotal = defender.power.military + helperPower;

  if (defenderTotal > attacker.power.military) {
    attacker.power.health -= 5;
    attacker.power.infrastructure -= 5;
    return "DEFENDER";
  } else {
    defender.power.economy -= 5;
    defender.power.military -= 5;
    return "ATTACKER";
  }
};
