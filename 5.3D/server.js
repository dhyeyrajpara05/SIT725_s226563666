// SIT725 Task 5.3D - Books catalogue with MVC + MongoDB + safe writes
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const booksRoutes = require("./routes/books.routes");
const booksController = require("./controllers/books.controller");

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB URI hardcoded as the task asks (same DB name as seed.js)
const MONGO_URI = "mongodb://127.0.0.1:27017/booksDB";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/books", booksRoutes);
app.get("/api/integrity-check42", booksController.integrityCheck);

// If the request body is broken JSON, reply 400 instead of an HTML error page
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ statusCode: 400, message: "Request body is not valid JSON", developedBy: "s226563666" });
  }
  next(err);
});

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
