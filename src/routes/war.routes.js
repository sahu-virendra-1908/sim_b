const r = require("express").Router();
const v = require("../middleware/verifyToken");
const c = require("../controllers/war.controller");
r.post("/attack", v, c.attack);
module.exports = r;
