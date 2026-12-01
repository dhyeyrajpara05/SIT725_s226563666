// SIT725 Task 4.2P - SecureCards with MongoDB (Mongoose)
const express = require("express");
const { connectDB } = require("./db");
const Risk = require("./models/Risk");
const Tip = require("./models/Tip");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// GET all risks, read from the database instead of a hard-coded array
app.get("/api/risks", async (req, res) => {
  try {
    const risks = await Risk.find({}).sort({ code: 1 });
    res.json({ statusCode: 200, data: risks, message: "Success" });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: "Could not load risks" });
  }
});

// GET one risk by its code, e.g. /api/risks/A03
app.get("/api/risks/:code", async (req, res) => {
  const risk = await Risk.findOne({ code: req.params.code.toUpperCase() });
  if (!risk) {
    return res.status(404).json({ statusCode: 404, message: "Risk not found" });
  }
  res.json({ statusCode: 200, data: risk, message: "Success" });
});

// GET the latest tips (newest first)
app.get("/api/tips", async (req, res) => {
  try {
    const tips = await Tip.find({}).sort({ createdAt: -1 }).limit(10);
    res.json({ statusCode: 200, data: tips, message: "Success" });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: "Could not load tips" });
  }
});

// POST a new tip - the form logic now runs on the server
app.post("/api/tips", async (req, res) => {
  try {
    // Only take the fields we expect, never the whole body
    const { author, riskCode, message } = req.body;

    // Make sure the tip is linked to a risk that really exists
    const riskExists = await Risk.exists({ code: riskCode });
    if (!riskExists) {
      return res.status(400).json({ statusCode: 400, message: "Please choose a valid risk" });
    }

    const tip = new Tip({ author, riskCode, message });
    await tip.save(); // schema validation runs here
    res.status(201).json({ statusCode: 201, data: tip, message: "Tip saved" });
  } catch (err) {
    // Turn Mongoose validation errors into short, readable messages
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ statusCode: 400, message: messages.join(". ") });
    }
    res.status(500).json({ statusCode: 500, message: "Could not save the tip" });
  }
});

connectDB()
  .then(() => {
    app.listen(port, () => console.log("App listening to: " + port));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB. Is it running?", err.message);
    process.exit(1);
  });
