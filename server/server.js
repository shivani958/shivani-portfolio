require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const Contact = require("./models/Contact");

const app = express();
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(",").map(v => v.trim()) : "http://localhost:5173"
}));
app.use(express.json({ limit: "10kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many messages sent. Please try again later." }
});

app.get("/", (req, res) => res.json({ message: "Shivani Portfolio API is running." }));
app.get("/api/health", (req, res) => res.json({
  status: "ok",
  database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
}));

app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, message } = req.body || {};
    if (![name, email, message].every(value => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "Name, email and message are required." });
    }
    const cleanEmail = email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleanEmail)) return res.status(400).json({ message: "Please provide a valid email address." });
    if (name.trim().length < 2 || name.trim().length > 80) return res.status(400).json({ message: "Name must be between 2 and 80 characters." });
    if (message.trim().length < 5 || message.trim().length > 2000) return res.status(400).json({ message: "Message must be between 5 and 2000 characters." });

    const savedMessage = await Contact.create({
      name: name.trim(),
      email: cleanEmail,
      message: message.trim()
    });
    return res.status(201).json({ message: "Message saved successfully.", id: savedMessage._id });
  } catch (error) {
    console.error("Contact form error:", error.message);
    return res.status(500).json({ message: "Server error while saving your message." });
  }
});

app.use((req, res) => res.status(404).json({ message: "Route not found." }));

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Portfolio API running on port ${PORT}`));
  })
  .catch(error => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
