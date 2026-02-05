// const Question = require("../models/Question");
// const User = require("../models/User");
// const { applyOption } = require("../utils/questionEngine");

// exports.answerOption = async (req, res) => {
//   const { questionId, optionIndex } = req.body;
//   const user = await User.findOne({ firebaseUid: req.firebaseUid });
//   const q = await Question.findById(questionId);

//   const option = q.options[optionIndex];
//   applyOption(user, option);

//   await user.save();
//   res.json({ nextQuestionId: option.nextQuestionId });
// };

// exports.answerInput = async (req, res) => {
//   const { questionId, answer } = req.body;
//   const q = await Question.findById(questionId);
//   if (q.correctAnswer !== answer)
//     return res.status(400).json({ message: "Wrong Answer" });

//   const user = await User.findOne({ firebaseUid: req.firebaseUid });
//   Object.keys(q.reward).forEach(k => user.power[k] += q.reward[k]);
//   await user.save();

//   res.json({ success: true });
// };

const Question = require("../models/Question");
const User = require("../models/User");
const { applyImpact, checkCollapse } = require("../utils/questionEngine");

exports.answerOption = async (req, res) => {
  const { optionIndex } = req.body;

  const user = await User.findOne({ firebaseUid: req.firebaseUid });
  if (user.game.finished)
    return res.status(400).json({ message: "Game finished" });

  const q = await Question.findById(user.game.currentQuestion);
  if (!q || q.type !== "option")
    return res.status(400).json({ message: "Invalid question" });

  const option = q.options[optionIndex];
  if (!option)
    return res.status(400).json({ message: "Invalid option" });

  applyImpact(user, option.powerImpact);

  if (checkCollapse(user)) {
    user.game.finished = true;
    await user.save();
    return res.json({ end: "collapse" });
  }

  user.game.currentQuestion = option.nextQuestionId;
  await user.save();

  res.json({ nextQuestionId: option.nextQuestionId });
};

exports.answerInput = async (req, res) => {
  const { answer } = req.body;

  const user = await User.findOne({ firebaseUid: req.firebaseUid });
  if (user.game.finished)
    return res.status(400).json({ message: "Game finished" });

  const q = await Question.findById(user.game.currentQuestion);
  if (!q || q.type !== "input")
    return res.status(400).json({ message: "Invalid question" });

  if (q.correctAnswer.trim().toLowerCase() !== answer.trim().toLowerCase())
    return res.status(400).json({ message: "Wrong Answer" });

  applyImpact(user, q.reward);

  if (checkCollapse(user)) {
    user.game.finished = true;
    await user.save();
    return res.json({ end: "collapse" });
  }

  if (q.isEnd) {
    user.game.finished = true;
    await user.save();
    return res.json({ end: q.endType });
  }

  user.game.currentQuestion = q.nextQuestionId;
  await user.save();

  res.json({ nextQuestionId: q.nextQuestionId });
};
