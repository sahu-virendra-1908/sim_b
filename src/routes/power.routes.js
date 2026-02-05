const r = require("express").Router();
const v = require("../middleware/verifyToken");
const a = require("../middleware/isAdmin");
const c = require("../controllers/power.controller");

r.get("/me", v, c.getMyPower);

r.post("/economy-to-military", v, c.convertEconomyToMilitary);
r.post("/build-infra", v, c.buildInfrastructure);
r.post("/upgrade-health", v, c.upgradeHealth);

r.post("/admin-adjust", v, a, c.adminAdjustPower);

module.exports = r;
