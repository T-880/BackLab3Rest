// Importerar mongoose
const mongoose = require("mongoose");

// Skapar ett schema som beskriver hur datan ska se ut
const workSchema = new mongoose.Schema({
  company: String,     // Företagsnamn
  title: String,       // Jobbtitel
  location: String,    // Plats
  startYear: Number,   // Startår
  endYear: Number      // Slutår
});

// Exporterar modellen så den kan användas i server.js
module.exports = mongoose.model("Work", workSchema);