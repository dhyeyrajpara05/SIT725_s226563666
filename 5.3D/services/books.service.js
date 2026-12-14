// Service layer: all database work for books happens here
const Book = require("../models/book.model");

const getAllBooks = () => Book.find({}).sort({ id: 1 });

const getBookById = (id) => Book.findOne({ id: id });

// Create: new Book(...) + save() runs every schema rule before writing
const createBook = (data) => {
  const book = new Book(data);
  return book.save();
};

// Update (PUT = full replacement): find the book, replace its fields,
// then save() so the same schema rules run again. Returns null if not found.
const updateBook = async (id, data) => {
  const book = await Book.findOne({ id: id });
  if (!book) return null;
  book.overwrite({ ...data, id: book.id }); // keep the original id
  return book.save();
};

module.exports = { getAllBooks, getBookById, createBook, updateBook };
