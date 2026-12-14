// Controllers handle the request and response, and ask the service for data
const booksService = require("../services/books.service");

const STUDENT_ID = "s226563666";
const ALLOWED_FIELDS = ["id", "title", "author", "year", "genre", "summary", "price"];

// Safe write check 1: the body must be a JSON object with only the documented fields
const findUnknownFields = (body) =>
  Object.keys(body).filter((key) => !ALLOWED_FIELDS.includes(key));

const isPlainObject = (body) =>
  body !== null && typeof body === "object" && !Array.isArray(body);

// Turns Mongoose errors into a clear 400 / 409 response
const handleWriteError = (err, res) => {
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) =>
      e.name === "CastError" ? `${e.path} has the wrong type` : e.message
    );
    return res.status(400).json({ statusCode: 400, message: "Validation failed", errors, developedBy: STUDENT_ID });
  }
  if (err.name === "StrictModeError") {
    return res.status(400).json({ statusCode: 400, message: err.message, developedBy: STUDENT_ID });
  }
  if (err.code === 11000) {
    return res.status(409).json({ statusCode: 409, message: "A book with this id already exists", developedBy: STUDENT_ID });
  }
  console.error(err);
  return res.status(500).json({ statusCode: 500, message: "Something went wrong on the server", developedBy: STUDENT_ID });
};

const getAllBooks = async (req, res) => {
  try {
    const books = await booksService.getAllBooks();
    res.json({ statusCode: 200, data: books, message: "Success", developedBy: STUDENT_ID });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: "Could not load books", developedBy: STUDENT_ID });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await booksService.getBookById(req.params.id);
    if (!book) {
      return res.status(404).json({ statusCode: 404, message: "Book not found", developedBy: STUDENT_ID });
    }
    res.json({ statusCode: 200, data: book, message: "Success", developedBy: STUDENT_ID });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: "Could not load the book", developedBy: STUDENT_ID });
  }
};

// POST /api/books -> 201 created, 400 invalid, 409 duplicate id
const createBook = async (req, res) => {
  if (!isPlainObject(req.body)) {
    return res.status(400).json({ statusCode: 400, message: "Request body must be a JSON object", developedBy: STUDENT_ID });
  }
  const unknown = findUnknownFields(req.body);
  if (unknown.length > 0) {
    return res.status(400).json({ statusCode: 400, message: `Unknown field(s) not allowed: ${unknown.join(", ")}`, developedBy: STUDENT_ID });
  }
  try {
    // Safe write check 2: explicit duplicate check gives a clear 409
    if (typeof req.body.id === "string" && (await booksService.getBookById(req.body.id.trim()))) {
      return res.status(409).json({ statusCode: 409, message: "A book with this id already exists", developedBy: STUDENT_ID });
    }
    const book = await booksService.createBook(req.body);
    res.status(201).json({ statusCode: 201, data: book, message: "Book created", developedBy: STUDENT_ID });
  } catch (err) {
    handleWriteError(err, res);
  }
};

// PUT /api/books/:id -> 200 updated, 400 invalid, 404 not found
const updateBook = async (req, res) => {
  if (!isPlainObject(req.body)) {
    return res.status(400).json({ statusCode: 400, message: "Request body must be a JSON object", developedBy: STUDENT_ID });
  }
  const unknown = findUnknownFields(req.body);
  if (unknown.length > 0) {
    return res.status(400).json({ statusCode: 400, message: `Unknown field(s) not allowed: ${unknown.join(", ")}`, developedBy: STUDENT_ID });
  }
  // id is immutable: it comes from the URL and cannot be sent in the body
  if ("id" in req.body) {
    return res.status(400).json({ statusCode: 400, message: "id cannot be changed", developedBy: STUDENT_ID });
  }
  try {
    const book = await booksService.updateBook(req.params.id, req.body);
    if (!book) {
      return res.status(404).json({ statusCode: 404, message: "Book not found", developedBy: STUDENT_ID });
    }
    res.status(200).json({ statusCode: 200, data: book, message: "Book updated", developedBy: STUDENT_ID });
  } catch (err) {
    handleWriteError(err, res);
  }
};

// GET /api/integrity-check42 -> 204 No Content
const integrityCheck = (req, res) => res.status(204).end();

module.exports = { getAllBooks, getBookById, createBook, updateBook, integrityCheck };
