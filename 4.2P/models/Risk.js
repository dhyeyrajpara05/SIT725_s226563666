const mongoose = require("mongoose");

// One document per OWASP Top 10 risk
const riskSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, match: /^A\d{2}$/ },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  summary: { type: String, required: true, maxlength: 300 },
  exampleAttack: { type: String, required: true, maxlength: 300 },
  prevention: { type: String, required: true, maxlength: 300 },
  image: { type: String, required: true },
  referenceUrl: { type: String, required: true, match: /^https:\/\// }
});

module.exports = mongoose.model("Risk", riskSchema);
