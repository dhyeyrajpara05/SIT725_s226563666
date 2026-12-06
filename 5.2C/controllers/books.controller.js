// Controllers handle the request and response, and ask the service for data
const booksService = require("../services/books.service");

const getAllBooks = async (req, res) => {
  try {
    const books = await booksService.getAllBooks();
    res.json({ statusCode: 200, data: books, message: "Success" });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: "Could not load books" });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await booksService.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ statusCode: 404, message: "Book not found" });
    }
    res.json({ statusCode: 200, data: book, message: "Success" });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: "Could not load the book" });
  }
};

module.exports = { getAllBooks, getBookById };
