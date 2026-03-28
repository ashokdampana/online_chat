const mongoose = require("mongoose");
const config = require("./config");

const connectDB = async () => {
  try {
    await mongoose.connect( config.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error('Db connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;