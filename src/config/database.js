const mongoose = require("mongoose");
const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://npniharika_db:9VhQ5P0pg@clustehhhhrnode.k5mwvs3.mongodb.net/devTinder1",
  );
};

module.exports = { connectDB };
