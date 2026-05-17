const journalRoutes =
  require("./routes/journalRoutes");
const moodRoutes =
  require("./routes/moodRoutes");
const commentRoutes =
  require("./routes/commentRoutes");
const postRoutes = require("./routes/postRoutes");
const spaceRoutes = require("./routes/spaceRoutes");
const reflectionRoutes = require("./routes/reflectionRoutes");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");

const express = require("express");
const cors = require("cors");

require("dotenv").config();

const app = express();

connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/reflection", reflectionRoutes);

app.use("/api/spaces", spaceRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

app.use("/api/moods", moodRoutes);
app.use("/api/journals", journalRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Healing Tails API Running 🌿");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});