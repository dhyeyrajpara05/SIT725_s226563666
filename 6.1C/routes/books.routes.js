// Routes only map URLs to controller functions (no logic here)
const express = require("express");
const router = express.Router();
const booksController = require("../controllers/books.controller");

router.get("/", booksController.getAllBooks);
router.get("/:id", booksController.getBookById);
router.get("/:id/total", booksController.getOrderTotal);

module.exports = router;
