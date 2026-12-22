const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    const { token } = cookies;
    if (!token) {
      throw new Error("Token not found");
    }
    const decodedObj = await jwt.verify(token, "abc");
    const id = decodedObj;
    const user = await User.findById(decodedObj._id);
    if (!user) {
      throw new Error("User not found");
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(400).send("Error fetching profile: " + err.message);
  }
};

module.exports = userAuth;
