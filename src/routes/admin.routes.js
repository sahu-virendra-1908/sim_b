const r = require("express").Router();
const verifyUid = require("../middleware/verifyUid");
const isAdmin = require("../middleware/isAdmin");
const adminController = require("../controllers/admin.controller");

// WAR ZONE
r.post("/war", verifyUid, isAdmin, adminController.toggleWarZone);

// QUESTION MANAGEMENT
r.post("/question", verifyUid, isAdmin, adminController.createQuestion);
r.post("/question/pause", verifyUid, isAdmin, adminController.pauseQuestion);

module.exports = r;



// const r = require("express").Router();
// const verifyUid = require("../middleware/verifyUid"); // ❗ verifyToken nahi
// const isAdmin = require("../middleware/isAdmin");
// const adminController = require("../controllers/admin.controller");

// // 🔥 WAR ZONE
// r.post("/war", verifyUid, isAdmin, adminController.toggleWarZone);

// // 🔥 QUESTION MANAGEMENT
// r.post("/question", verifyUid, isAdmin, adminController.createQuestion);
// r.post("/question/pause", verifyUid, isAdmin, adminController.pauseQuestion);

// module.exports = r;





