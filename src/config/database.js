const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect("abc");
};

module.exports = { connectDB };
