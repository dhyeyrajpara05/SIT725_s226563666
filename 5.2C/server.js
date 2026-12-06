// SIT725 Task 5.2C - Books catalogue with MVC + MongoDB
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const booksRoutes = require("./routes/books.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB URI hardcoded as the task asks (same DB name as seed.js)
const MONGO_URI = "mongodb://127.0.0.1:27017/booksDB";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/books", booksRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB: booksDB");
    app.listen(PORT, () => {
      console.log(`Books catalogue running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB. Is it running?", err.message);
    process.exit(1);
  });
