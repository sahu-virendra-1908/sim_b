const express = require("express");
const cors = require("cors");
const http = require("http");
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// REST routes
app.use("/auth", require("./routes/auth.routes"));
app.use("/question", require("./routes/question.routes"));
app.use("/power", require("./routes/power.routes"));
app.use("/war", require("./routes/war.routes"));
app.use("/admin", require("./routes/admin.routes"));
app.use("/leaderboard", require("./routes/leaderboard.routes"));

const server = http.createServer(app);

// SOCKET INIT
const { Server } = require("socket.io");
const io = new Server(server, {
  cors: { origin: "*" }
});

// socket logic
require("./socket/war.socket")(io);

server.listen(5000, () => {
  console.log("🔥 Server + Socket running on http://localhost:5000");
});
