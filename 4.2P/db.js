const mongoose = require("mongoose");

// Local MongoDB by default; set MONGO_URI to use MongoDB Atlas instead
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/securecardsDB";

const connectDB = () => {
  mongoose.connection.on("connected", () => console.log("Connected to MongoDB: securecardsDB"));
  mongoose.connection.on("error", (err) => console.error("MongoDB error:", err.message));
  return mongoose.connect(MONGO_URI);
};

module.exports = { connectDB, MONGO_URI };
