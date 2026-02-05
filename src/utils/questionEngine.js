exports.applyImpact = (user, impact) => {
  Object.keys(impact).forEach(k => {
    user.power[k] += impact[k];
  });
};

exports.checkCollapse = (user) => {
  return (
    user.power.economy <= 0 ||
    user.power.health <= 0 ||
    user.power.infrastructure <= 0 ||
    user.power.military <= 0
  );
};
