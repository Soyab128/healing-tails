const mongoose = require("mongoose");

const journalSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  title: {
    type: String,
    default: "Untitled Entry"
  },

  content: {
    type: String,
    required: true
  },

  mood: {
    type: String,
    default: ""
  },

  tags: [
    {
      type: String
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model(
  "Journal",
  journalSchema
);