const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const dataFile = path.join(__dirname, "responses.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, "[]", "utf8");
}

app.post("/api/rsvp", (req, res) => {
  try {
    const { guestName, attending, totalGuests, message } = req.body;

    if (!guestName || typeof attending !== "boolean" || !totalGuests) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields."
      });
    }

    const existingData = JSON.parse(fs.readFileSync(dataFile, "utf8"));

    const newEntry = {
      id: Date.now(),
      guestName,
      attending,
      totalGuests,
      message: message || "",
      submittedAt: new Date().toISOString()
    };

    existingData.push(newEntry);
    fs.writeFileSync(dataFile, JSON.stringify(existingData, null, 2), "utf8");

    res.json({
      success: true,
      message: "RSVP submitted successfully."
    });
  } catch (error) {
    console.error("Error saving RSVP:", error);
    res.status(500).json({
      success: false,
      message: "Server error while saving RSVP."
    });
  }
});

app.get("/api/rsvps", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
    res.json(data);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not load responses."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});