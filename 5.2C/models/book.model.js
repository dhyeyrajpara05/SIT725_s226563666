// Model: the Book schema. Price is stored in AUD as Decimal128 so cents are exact.
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    summary: { type: String, required: true },
    price: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
      // Decimal128 would show up as {"$numberDecimal": "29.99"} in JSON,
      // so turn it into a normal string like "29.99" when sending it
      get: (value) => (value ? value.toString() : value)
    }
  },
  {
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
