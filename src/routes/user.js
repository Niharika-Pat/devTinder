const express = require("express");
const ConnectionRequest = require("../models/connectionRequest");
const userRouter = express.Router();
const userAuth = require("../middlewares/auth");
const user = require("../models/user");

userRouter.get("/user/requests/recieved", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const connectionRequest = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: "interested",
    }).populate("fromUserId", ["firstName", "lastName"]);
    res.json({
      message: "Data fetched successfully",
      data: connectionRequest,
    });
  } catch (err) {
    res.status(400).send("Error while fetching connections:" + err);
  }
});

userRouter.get("/user/connections", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const connections = await ConnectionRequest.find({
      $or: [{ toUserId: loggedInUser._id }, { fromUserId: loggedInUser._id }],
      status: "accepted",
    })
      .populate("fromUserId", ["firstName", "lastName"])
      .populate("toUserId", ["firstName", "lastName"]);

    const data = connections.map((row) => {
      if (row.fromUserId._id.toString === loggedInUser._id.toString) {
        return row.toUserId;
      }
      return row.fromUserId;
    });
    res.json({
      message: "Details fetched successfully",
      data: data,
    });
  } catch (err) {
    res.status(400).send("Error while fetching connections:" + err);
  }
});

userRouter.get("/feed", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;

    const page = req.query.page || 1;
    let limit = req.query.limit || 10;
    limit = limit > 50 ? 50 : limit;

    const connectRequestion = await ConnectionRequest.find({
      $or: [{ toUserId: loggedInUser._id }, { fromUserId: loggedInUser._id }],
    })
      .select("fromUserId toUserId")
      .populate("fromUserId", "firstName")
      .populate("toUserId", "firstName");

    const hiddenConnections = new Set();
    connectRequestion.map((req) => {
      hiddenConnections.add(req.fromUserId.toString());
      hiddenConnections.add(req.toUserId.toString());
    });

    const users = await user
      .find({
        $and: [
          { _id: { $nin: Array.from(hiddenConnections) } },
          { _id: { $ne: loggedInUser._id } },
        ],
      })
      .select("firstName lastName")
      .skip((page - 1) * limit)
      .limit(limit);
    res.send(users);
  } catch (err) {
    res.status(400).send("Problem in fetching the feed" + err);
  }
});

module.exports = userRouter;
