const express = require("express");
const profileRouter = express.Router();
const userAuth = require("../middlewares/auth");
const bcrypt = require("bcrypt");
const validator = require("validator");
const {
  validateSignupData,
  validateEditProfileData,
} = require("../utils/validations");

profileRouter.post("/profile/view", userAuth, async (req, res) => {
  try {
    res.send(req.user);
  } catch (err) {
    res.status(400).send("Error fetching profile: " + err.message);
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!validateEditProfileData(req)) {
      throw new Error("Invalid request data");
    }
    const loggedInUser = req.body;

    Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
    await loggedInUser.save();
    res.json({
      message: `${loggedInUser.firstName}profile updated successfully`,
      data: loggedInUser,
    });
  } catch (err) {
    res.status(400).send("Error editing profile: " + err.message);
  }
});

profileRouter.patch("/profile/password", userAuth, async (req, res) => {
  try {
    if (!req.body.password || !validator.isStrongPassword(req.body.password)) {
      throw new Error("New password is not strong");
    }
    const passwordHashNew = await bcrypt.hash(req.body.password, 10);
    req.user.password = passwordHashNew;
    await req.user.save();
    res.send("Password updated successfully");
  } catch (err) {
    res.status(400).send("Error updating password: " + err.message);
  }
});

module.exports = profileRouter;
