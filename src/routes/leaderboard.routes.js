const r = require("express").Router();
const c = require("../controllers/leaderboard.controller");
r.get("/", c.getLeaderboard);
module.exports = r;
