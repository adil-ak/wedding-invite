const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
<<<<<<< HEAD
const PORT = process.env.PORT || 3000;
=======
const PORT = 3000;
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925

const dataFile = path.join(__dirname, "responses.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, "[]", "utf8");
}

app.post("/api/rsvp", (req, res) => {
  try {
<<<<<<< HEAD
    const { guestName, totalGuests, message } = req.body;

    if (!guestName || !totalGuests) {
=======
    const { guestName, attending, totalGuests, message } = req.body;

    if (!guestName || typeof attending !== "boolean" || !totalGuests) {
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
      return res.status(400).json({
        success: false,
        message: "Missing required fields."
      });
    }

    const existingData = JSON.parse(fs.readFileSync(dataFile, "utf8"));

    const newEntry = {
      id: Date.now(),
      guestName,
<<<<<<< HEAD
=======
      attending,
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
      totalGuests,
      message: message || "",
      submittedAt: new Date().toISOString()
    };

    existingData.push(newEntry);
<<<<<<< HEAD

=======
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
    fs.writeFileSync(dataFile, JSON.stringify(existingData, null, 2), "utf8");

    res.json({
      success: true,
      message: "RSVP submitted successfully."
    });
  } catch (error) {
<<<<<<< HEAD
    console.error("RSVP save error:", error);
=======
    console.error("Error saving RSVP:", error);
>>>>>>> 6f8ff222f3a158316b0c28da831c3f5af9e2a925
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