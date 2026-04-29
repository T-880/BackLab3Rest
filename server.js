// Importerar nödvändiga paket
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Skapar Expressapplikationen
const app = express();

// Middleware för att kunna läsa JSON från requests
app.use(express.json());

// Tillåter anrop från andra domäner genom cors-paketet
app.use(cors());

// Ansluter till MongoDBdatabasen
mongoose.connect("mongodb://127.0.0.1:27017/workdb")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("MongoDB error:", err));

// Importerar modellen genom moongose scheman
const Work = require("./models/work");

// GET - Hämtar alla poster
app.get("/api/work", async (req, res) => {
  try {
    // Hämtar all data från databasen
    const data = await Work.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Serverfel vid hämtning" });
  }
});

// POST - Skapar en ny post
app.post("/api/work", async (req, res) => {
  try {
    // Hämtar data från request body
    const { company, title, location, startYear, endYear } = req.body;

    // Validering som försökrar att alla fält måste fyllas i
    if (!company || !title || !location || !startYear || !endYear) {
      return res.status(400).json({ message: "Alla fält måste fyllas i" });
    }

    // Skapar ett nytt objekt baserat på modellen
    const newWork = new Work({
      company,
      title,
      location,
      startYear,
      endYear
    });

    // Sparar posten i databasen
    await newWork.save();
    res.json(newWork);

  } catch (err) {
    res.status(500).json({ message: "Serverfel vid skapande" });
  }
});

// PUT - Uppdaterar en post via ID
app.put("/api/work/:id", async (req, res) => {
  try {
    // Uppdaterar posten och returnerar den nya versionen
    const updated = await Work.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // Om posten inte finns
    if (!updated) {
      return res.status(404).json({ message: "Hittades inte" });
    }

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: "Serverfel vid uppdatering" });
  }
});

// DELETE - Tar bort en post via ID
app.delete("/api/work/:id", async (req, res) => {
  try {
    // Raderar posten i databasen
    await Work.findByIdAndDelete(req.params.id);
    res.json({ message: "Borttagen" });

  } catch (err) {
    res.status(500).json({ message: "Serverfel vid borttagning" });
  }
});

// Startar servern på port 3000
app.listen(3000, () => {
  console.log("Server running on port 3000");
});