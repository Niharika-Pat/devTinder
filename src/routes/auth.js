const express = require("express");
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const userAuth = require("../middlewares/auth");
const { validateSignupData } = require("../utils/validations");

authRouter.post("/signup", async (req, res) => {
  // validate request
  try {
    validateSignupData(req);
    const { firstName, lastName, emailId, password } = req.body;
    // encrypt password
    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });

    await user.save();
    res.send("User added successfully");
  } catch (err) {
    res.status(400).send("Error adding user: " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;

    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("User not found");
    }
    const isValidPassword = user.validatePasswords(password);
    if (isValidPassword) {
      // craete JWT TOKEN
      const token = await user.getJWT();
      // ADD TOKEN TO THE COOKIE
      res.cookie("token", token);
      res.send("Login successfully");
    } else {
      throw new Error("Invalid password");
    }
  } catch (err) {
    res.status(400).send("Error logging in: " + err.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  res
    .cookie("token", null, {
      expires: new Date(Date.now()),
    })
    .send("Logout successfully");
});

module.exports = authRouter;
