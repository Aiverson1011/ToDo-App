require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Express routes

// get

// put

// post 

// delete


const port = 3000
app.listen(port, () => console.log("You are running on Port 3000"));
