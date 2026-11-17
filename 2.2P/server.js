// SIT725 Task 2.2P - Express web server with a simple calculator REST API
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON bodies (used by the POST endpoint)
app.use(express.json());

// Serve the web page and its files from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Turns the query values into numbers and checks they are valid
function readNumbers(query) {
  const a = parseFloat(query.a);
  const b = parseFloat(query.b);
  if (isNaN(a) || isNaN(b)) {
    return null;
  }
  return { a, b };
}

// The four basic operations
function calculate(operation, a, b) {
  switch (operation) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "multiply":
      return a * b;
    case "divide":
      return b === 0 ? null : a / b;
    default:
      return undefined;
  }
}

// GET /add?a=5&b=3  ->  { "operation": "add", "a": 5, "b": 3, "result": 8 }
// The same pattern works for /subtract, /multiply and /divide
["add", "subtract", "multiply", "divide"].forEach((operation) => {
  app.get(`/${operation}`, (req, res) => {
    const nums = readNumbers(req.query);
    if (!nums) {
      return res
        .status(400)
        .json({ error: "Please provide two numbers, e.g. /" + operation + "?a=5&b=3" });
    }

    const result = calculate(operation, nums.a, nums.b);
    if (result === null) {
      return res.status(400).json({ error: "Cannot divide by zero" });
    }

    res.json({ operation, a: nums.a, b: nums.b, result });
  });
});

// POST /api/calculate  with body { "a": 10, "b": 4, "operation": "multiply" }
app.post("/api/calculate", (req, res) => {
  const { a, b, operation } = req.body;
  const nums = readNumbers({ a, b });
  if (!nums) {
    return res.status(400).json({ error: "a and b must be numbers" });
  }

  const result = calculate(operation, nums.a, nums.b);
  if (result === undefined) {
    return res.status(400).json({ error: "operation must be add, subtract, multiply or divide" });
  }
  if (result === null) {
    return res.status(400).json({ error: "Cannot divide by zero" });
  }

  res.status(201).json({ operation, a: nums.a, b: nums.b, result });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
