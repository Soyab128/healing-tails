const mongoose = require("mongoose");

const spaceSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    unique: true
  },

  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Space", spaceSchema);