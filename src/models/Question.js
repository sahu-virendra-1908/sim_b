// const mongoose = require("mongoose");

// const questionSchema = new mongoose.Schema({
//   type: { type: String, enum: ["option", "input"], required: true },
//   text: String,

//   options: [{
//     text: String,
//     powerImpact: {
//       economy: Number,
//       military: Number,
//       health: Number,
//       infrastructure: Number
//     },
//     nextQuestionId: mongoose.Schema.Types.ObjectId
//   }],

//   correctAnswer: String,
//   reward: {
//     economy: Number,
//     military: Number,
//     health: Number,
//     infrastructure: Number
//   },

//   isPaused: { type: Boolean, default: false }
// });

// module.exports = mongoose.model("Question", questionSchema);


const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema({
  text: String,

  powerImpact: {
    economy: { type: Number, default: 0 },
    military: { type: Number, default: 0 },
    health: { type: Number, default: 0 },
    infrastructure: { type: Number, default: 0 }
  },

  nextQuestionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Question",
    required: true
  }
});

const questionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["option", "input"],
    required: true
  },

  text: { type: String, required: true },

  // OPTION TYPE
  options: [optionSchema],

  // INPUT TYPE
  correctAnswer: String,

  reward: {
    economy: { type: Number, default: 0 },
    military: { type: Number, default: 0 },
    health: { type: Number, default: 0 },
    infrastructure: { type: Number, default: 0 }
  },

  // INPUT ke baad konsa question
  nextQuestionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Question",
    default: null
  },

  // winner / collapse bhi node
  isEnd: { type: Boolean, default: false },
  endType: {
    type: String,
    enum: ["winner", "collapse"],
    default: null
  },

  isPaused: { type: Boolean, default: false }
});

module.exports = mongoose.model("Question", questionSchema);
