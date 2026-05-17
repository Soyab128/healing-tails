const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  displayName: {
  type: String
},

  space: {
    type: String,
    required: true
  },

  content: {
    type: String,
    required: true
  },

  sensitive: {
    type: Boolean,
    default: false
  },

likes: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
],

}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);