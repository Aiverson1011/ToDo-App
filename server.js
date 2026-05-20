require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Todo = require("./models/Todo");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Connect to Mongo
// test comment
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => {
    console.error("Mongo connection error:", err.message);
    process.exit(1);
  });

// --- API Routes ---

// READ all
app.get("/api/todos", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

// CREATE
app.post("/api/todos", async (req, res) => {
  try {
    const { text, done } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "text is required" });
    }
    const todo = await Todo.create({ text: text.trim(), done: done });
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: "Failed to create todo" });
  }
});

// UPDATE (edit text and/or done)
app.put("/api/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const update = {};

    if (typeof req.body.text === "string") update.text = req.body.text.trim();
    if (typeof req.body.done === "boolean") update.done = req.body.done;

    const todo = await Todo.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true
    });

    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json(todo);
  } catch (err) {
    res.status(400).json({ error: "Failed to update todo" });
  }
});

// DELETE
app.delete("/api/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Todo.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "Todo not found" });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete todo" });
  }
});

// Serve the front-end
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
