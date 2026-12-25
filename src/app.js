const express = require("express");

const { connectDB } = require("./config/database");
const app = express();
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(cookieParser());

// app.post("/update", async (req, res) => {
//   const userId = req.body.userId;
//   const data = req.body;
//   try {
//     const user = await User.findByIdAndUpdate({ _id: userId }, data, {
//       runValidators: true,
//     });
//     res.send("User updated successfully");
//   } catch (err) {
//     res.status(400).send("Error updating user: " + err.message);
//   }
// });

// app.delete("/delete/:userId", async (req, res) => {
//   const userId = req.params?.userId;
//   try {
//     const user = await User.deleteOne({ _id: userId });
//     res.send("User deleted successfully");
//   } catch (err) {
//     res.status(400).send("Error deleting user: " + err.message);
//   }
// });

// app.get("/feeds", async (req, res) => {
//   try {
//     const us = await User.find({});
//     res.send(us);
//   } catch (err) {
//     res.status(400).send("Error fetching users: " + err.message);
//   }
// });

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

connectDB()
  .then(() => {
    app.listen(5555, () => console.log("Server is running on port 5555"));
  })
  .catch((err) => console.error("Database connection error:", err));
