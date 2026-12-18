const express = require("express");
const User = require("./models/user");
const { connectDB } = require("./config/database");
const app = express();

app.post("/signup", async (req, res) => {
  const user = new User({
    firstName: "Niharika",
    lastName: "Patlan",
    emailId: "niha@gmail.com",
    password: "abcd",
    age: 22,
    gender: "Female",
  });
  try {
    await user.save();
    res.send("User added successfully");
  } catch (err) {
    res.status(400).send("Error adding user: " + err.message);
  }
});

connectDB()
  .then(() => {
    app.listen(5555, () => console.log("Server is running on port 5555"));
  })
  .catch((err) => console.error("Database connection error:", err));
