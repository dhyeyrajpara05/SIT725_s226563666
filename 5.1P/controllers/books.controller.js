// Controllers handle the request and response, and ask the service for data
const booksService = require("../services/books.service");

const getAllBooks = (req, res) => {
  const books = booksService.getAllBooks();
  res.json({ statusCode: 200, data: books, message: "Success" });
};

const getBookById = (req, res) => {
  const book = booksService.getBookById(req.params.id);
  if (!book) {
    return res.status(404).json({ statusCode: 404, message: "Book not found" });
  }
  res.json({ statusCode: 200, data: book, message: "Success" });
};

module.exports = { getAllBooks, getBookById };
