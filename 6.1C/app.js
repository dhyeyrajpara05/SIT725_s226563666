// Builds the Express app. It is kept separate from server.js so the tests
// can load the app without starting a real server on a port.
const express = require("express");
const path = require("path");
const booksRoutes = require("./routes/books.routes");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/books", booksRoutes);

module.exports = app;
