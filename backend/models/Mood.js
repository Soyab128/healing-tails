const mongoose = require("mongoose");

const moodSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  mood: {
    type: String,
    required: true
  },

  note: {
    type: String,
    default: ""
  }

}, { timestamps: true });

module.exports = mongoose.model(
  "Mood",
  moodSchema
);