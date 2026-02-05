const Question = require("../models/Question");
const WarZone = require("../models/WarZone");

/* =========================
   WAR ZONE ON / OFF
========================= */
exports.toggleWarZone = async (req, res) => {
  const { isActive } = req.body;

  let war = await WarZone.findOne();
  if (!war) {
    war = await WarZone.create({ isActive });
  } else {
    war.isActive = isActive;
    await war.save();
  }

  res.json({ success: true, isActive });
};

/* =========================
   CREATE QUESTION (ADVANCED)
========================= */
exports.createQuestion = async (req, res) => {
  const {
    type,                 // "option" | "input"
    text,
    options,              // option type
    correctAnswer,        // input type
    reward,               // input type
    nextQuestionId,       // input type
    isEnd,                // true / false
    endType               // "winner" | "collapse"
  } = req.body;

  if (!type || !text) {
    return res.status(400).json({ message: "type and text required" });
  }

  const questionData = {
    type,
    text,
    isEnd: isEnd || false,
    endType: isEnd ? endType : null
  };

  /* ---------- OPTION QUESTION ---------- */
  if (type === "option") {
    if (!Array.isArray(options) || options.length === 0) {
      return res.status(400).json({ message: "Options required for option type" });
    }

    // validate each option
    questionData.options = options.map(opt => ({
      text: opt.text,
      powerImpact: opt.powerImpact || {},
      nextQuestionId: opt.nextQuestionId
    }));
  }

  /* ---------- INPUT / RIDDLE QUESTION ---------- */
  if (type === "input") {
    if (!correctAnswer) {
      return res.status(400).json({ message: "correctAnswer required for input type" });
    }

    questionData.correctAnswer = correctAnswer;
    questionData.reward = reward || {};
    questionData.nextQuestionId = nextQuestionId || null;
  }

  const question = await Question.create(questionData);

  res.json({
    message: "Question created successfully",
    questionId: question._id
  });
};

/* =========================
   PAUSE / RESUME QUESTION
========================= */
exports.pauseQuestion = async (req, res) => {
  const { questionId, isPaused } = req.body;

  const question = await Question.findById(questionId);
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }

  question.isPaused = isPaused;
  await question.save();

  res.json({
    success: true,
    message: isPaused ? "Question paused" : "Question resumed"
  });
};

const Question = require("../models/Question");

/**
 * BULK UPLOAD QUESTIONS (IMAGE BASED GRAPH)
 */
exports.bulkCreateQuestions = async (req, res) => {
  const { questions } = req.body;

  if (!Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ message: "Questions array required" });
  }

  // 1️⃣ First pass: create questions WITHOUT nextQuestionId
  const created = await Question.insertMany(
    questions.map(q => ({
      type: q.type,
      text: q.text,
      options: q.type === "option"
        ? q.options.map(o => ({
            text: o.text,
            powerImpact: o.powerImpact
          }))
        : [],
      correctAnswer: q.type === "input" ? q.correctAnswer : null,
      reward: q.type === "input" ? q.reward : {},
      isEnd: q.isEnd || false,
      endType: q.endType || null
    }))
  );

  // 2️⃣ Map tempKey → Mongo _id
  const idMap = {};
  created.forEach((doc, i) => {
    idMap[questions[i].key] = doc._id;
  });

  // 3️⃣ Second pass: update nextQuestionId
  for (let i = 0; i < created.length; i++) {
    const q = questions[i];
    const dbQ = created[i];

    if (q.type === "option") {
      dbQ.options = dbQ.options.map((opt, idx) => ({
        ...opt.toObject(),
        nextQuestionId: idMap[q.options[idx].next]
      }));
    }

    if (q.type === "input" && q.next) {
      dbQ.nextQuestionId = idMap[q.next];
    }

    await dbQ.save();
  }

  res.json({
    success: true,
    message: "Bulk questions created",
    count: created.length
  });
};
