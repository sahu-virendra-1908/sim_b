// const User = require("../models/User");

// exports.syncUser = async (req, res) => {
//   let user = await User.findOne({ firebaseUid: req.firebaseUid });
//   if (!user) {
//     user = await User.create({
//       firebaseUid: req.firebaseUid,
//       email: req.body.email,
//       username: req.body.username
//     });
//   }
//   res.json(user);
// };
const User = require("../models/User");

exports.syncUser = async (req, res) => {
  const { firebaseUid, email, password } = req.body;

  if (!firebaseUid || !email || !password) {
    return res.status(400).json({
      message: "firebaseUid, email and password are required"
    });
  }

  let user = await User.findOne({ firebaseUid });

  if (!user) {
    user = await User.create({
      firebaseUid,
      email,
      password,
      role: "player"
    });
  }

  res.json({
    _id: user._id,
    firebaseUid: user.firebaseUid,
    email: user.email,
    username: user.username,
    password: user.password,
    role: user.role,
    power: user.power
  });
};
