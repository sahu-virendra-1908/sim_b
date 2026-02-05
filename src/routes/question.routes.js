const r = require("express").Router();
const v = require("../middleware/verifyToken");
const c = require("../controllers/question.controller");
r.post("/option", v, c.answerOption);
r.post("/input", v, c.answerInput);
module.exports = r;
