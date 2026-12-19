// Controllers handle the request and response, and ask the service for data
const booksService = require("../services/books.service");
const { calculateTotal } = require("../utils/priceCalculator");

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

// GET /api/books/:id/total?quantity=2&discount=10
// Uses the calculation function to price an order for one book.
const getOrderTotal = (req, res) => {
  const book = booksService.getBookById(req.params.id);
  if (!book) {
    return res.status(404).json({ statusCode: 404, message: "Book not found" });
  }

  // Query values arrive as text, so turn them into numbers.
  // quantity defaults to 1 and discount to 0 when they are not given.
  const quantity = req.query.quantity === undefined ? 1 : Number(req.query.quantity);
  const discount = req.query.discount === undefined ? 0 : Number(req.query.discount);

  try {
    const total = calculateTotal(book.price, quantity, discount);
    res.json({
      statusCode: 200,
      data: { id: book.id, title: book.title, unitPrice: book.price, quantity, discount, total },
      message: "Success"
    });
  } catch (err) {
    // the calculator rejected the input, so it is the client's mistake: 400
    res.status(400).json({ statusCode: 400, message: err.message });
  }
};

module.exports = { getAllBooks, getBookById, getOrderTotal };
