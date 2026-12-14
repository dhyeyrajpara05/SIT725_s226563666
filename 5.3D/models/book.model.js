// Model: the Book schema with field-level validation rules.
// These rules run on the server every time a book is created or updated.
const mongoose = require("mongoose");

const GENRES = [
  "Science Fiction", "Fantasy", "Classic", "Historical Fiction", "Mystery",
  "Romance", "Thriller", "Horror", "Non-Fiction", "Biography", "Poetry", "Other"
];

const bookSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      cast: false, // don't silently turn a number into a string
      required: [true, "id is required"],
      unique: true,
      immutable: true, // id can never be changed after the book is created
      trim: true,
      maxlength: [20, "id must be at most 20 characters"],
      match: [/^b[0-9]+$/, "id must be the letter b followed by digits, e.g. b6"]
    },
    title: {
      type: String,
      cast: false,
      required: [true, "title is required"],
      trim: true,
      minlength: [1, "title must be at least 1 character"],
      maxlength: [200, "title must be at most 200 characters"]
    },
    author: {
      type: String,
      cast: false,
      required: [true, "author is required"],
      trim: true,
      minlength: [2, "author must be at least 2 characters"],
      maxlength: [100, "author must be at most 100 characters"],
      // letters (including accents like ë), spaces, dots, apostrophes and hyphens
      match: [/^[\p{L} .'-]+$/u, "author can only contain letters, spaces, . ' and -"]
    },
    year: {
      type: Number,
      cast: false, // "2020" as a string is rejected, it must be a real number
      required: [true, "year is required"],
      min: [1450, "year must be 1450 or later (the printing press)"],
      validate: [
        { validator: Number.isInteger, message: "year must be a whole number" },
        {
          // checked at the time of the request, so it stays correct every year
          validator: (value) => value <= new Date().getFullYear(),
          message: "year cannot be in the future"
        }
      ]
    },
    genre: {
      type: String,
      cast: false,
      required: [true, "genre is required"],
      enum: { values: GENRES, message: "genre must be one of: " + GENRES.join(", ") }
    },
    summary: {
      type: String,
      cast: false,
      required: [true, "summary is required"],
      trim: true,
      minlength: [10, "summary must be at least 10 characters"],
      maxlength: [1000, "summary must be at most 1000 characters"]
    },
    price: {
      type: mongoose.Schema.Types.Decimal128,
      required: [true, "price is required"],
      validate: {
        // a real AUD amount: up to 2 decimal places, between 0.01 and 1000.00
        validator: (value) => {
          const text = value.toString();
          if (!/^\d+(\.\d{1,2})?$/.test(text)) return false;
          const amount = Number(text);
          return amount >= 0.01 && amount <= 1000;
        },
        message: "price must be between 0.01 and 1000.00 AUD with at most 2 decimal places"
      },
      // send "29.99" in JSON instead of {"$numberDecimal": "29.99"}
      get: (value) => (value ? value.toString() : value)
    }
  },
  {
    strict: "throw", // unknown fields cause an error instead of being silently dropped
    toJSON: {
      getters: true,
      transform: (doc, ret) => {
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

module.exports = mongoose.model("Book", bookSchema);
module.exports.GENRES = GENRES;
