require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Express routes

// --- API Routes ---

// READ all
app.get("/api/todos", async (req, res) => {

});

// CREATE
app.post("/api/todos", async (req, res) => {
 
});

// UPDATE (edit text and/or done)
app.put("/api/todos/:id", async (req, res) => {
 
});

// DELETE
app.delete("/api/todos/:id", async (req, res) => {
 
});

const port = 3000
app.listen(port, () => console.log("You are running on Port 3000"));
