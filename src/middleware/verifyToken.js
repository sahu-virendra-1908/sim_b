module.exports = (req, res, next) => {
  const firebaseUid =
    req.headers["x-firebase-uid"] || req.body.firebaseUid;

  if (!firebaseUid) {
    return res.status(401).json({
      message: "firebaseUid missing"
    });
  }

  req.firebaseUid = firebaseUid;
  next();
};
