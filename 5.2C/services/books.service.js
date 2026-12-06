// Service layer: reads books from MongoDB (no hardcoded data any more)
const Book = require("../models/book.model");

const getAllBooks = () => Book.find({}).sort({ id: 1 });

const getBookById = (id) => Book.findOne({ id: id });

module.exports = { getAllBooks, getBookById };
