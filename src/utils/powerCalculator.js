exports.applyPower = (user, power) => {
  for (let key in power) {
    user.power[key] += power[key] || 0;
  }
};
