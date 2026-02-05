// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   firebaseUid: { type: String, unique: true },
//   username: { type: String, unique: true },
//   email: String,
//   role: { type: String, enum: ["admin", "player"], default: "player" },
//   password:{ type: String , required: true},

//   power: {
//     economy: { type: Number, default: 10 },
//     military: { type: Number, default: 10 },
//     health: { type: Number, default: 10 },
//     infrastructure: { type: Number, default: 10 }
//   },

//   attacksDone: { type: Number, default: 0 },
//   attackedCount: { type: Number, default: 0 }
// });

// module.exports = mongoose.model("User", userSchema);

const userSchema = new mongoose.Schema({
  firebaseUid: { type: String, unique: true },
  username: { type: String, unique: true },
  email: String,
  role: { type: String, enum: ["admin", "player"], default: "player" },
  password: { type: String, required: true },

  power: {
    economy: { type: Number, default: 10 },
    military: { type: Number, default: 10 },
    health: { type: Number, default: 10 },
    infrastructure: { type: Number, default: 10 }
  },

  game: {
    currentQuestion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question"
    },
    finished: { type: Boolean, default: false }
  }
});

module.exports = mongoose.model("User", userSchema);
