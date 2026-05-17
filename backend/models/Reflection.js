const mongoose = require("mongoose");

const reflectionSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  text: {
    type: String,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Reflection", reflectionSchema);