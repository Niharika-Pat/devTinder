const mongoose = require("mongoose");
const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://npniharika_db_user:9VhQ5P0p3jCVg1Og@clusternode.k5mwvs3.mongodb.net/devTinder",
  );
};

module.exports = { connectDB };
