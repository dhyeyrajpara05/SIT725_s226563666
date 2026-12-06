// SIT725 Task 5.1P - Books catalogue using the MVC structure from the Week 5 prac
const express = require("express");
const path = require("path");
const booksRoutes = require("./routes/books.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// All book routes live under /api/books
app.use("/api/books", booksRoutes);

app.listen(PORT, () => {
  console.log(`Books catalogue running at http://localhost:${PORT}`);
});
