const mongoose = require("mongoose");

// Security tips that visitors submit through the form
const tipSchema = new mongoose.Schema(
  {
    author: {
      type: String,
      required: [true, "Please enter your name"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [40, "Name must be 40 characters or less"]
    },
    riskCode: {
      type: String,
      required: [true, "Please choose a risk"],
      match: [/^A\d{2}$/, "Please choose a valid risk"]
    },
    message: {
      type: String,
      required: [true, "Please write a tip"],
      trim: true,
      minlength: [10, "Tip must be at least 10 characters"],
      maxlength: [300, "Tip must be 300 characters or less"]
    }
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("Tip", tipSchema);
