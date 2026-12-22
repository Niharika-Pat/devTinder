const express = require("express");
const userAuth = require("../middlewares/auth");
const requestRouter = express.Router();
const ConnectionRequest = require("../models/connectionRequest");
const User = request("../models/user");

requestRouter.post(
  "/request/send/:status/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedStatus = ["ignored, interested"];
      if (!allowedStatus.includes(status)) {
        return res.status(400).send("Bad request");
      }

      const existingConnectionRequest = await ConnectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });
      if (existingConnectionRequest) {
        return res.status(400).send("Existing connection request");
      }

      const user = await User.findById(toUserId);
      if (!user) {
        return res.status(404).send("User does not exist");
      }

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });
      const result = await connectionRequest.save();
      res.json({
        message: "Connection request sent",
        result,
      });
    } catch (err) {
      res.status(400).send("Error logging in: " + err.message);
    }
  },
);

module.exports = requestRouter;
