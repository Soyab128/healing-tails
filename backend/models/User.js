const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  username: {
  type: String,
  default: "Anonymous"
},

  anonymousName: {
  type: String,
  default: function () {

    const names = [
      "Silent Soul",
      "Healing Moon",
      "Calm Whisper",
      "Hidden Bloom",
      "Peaceful Mind",
      "Gentle Wave",
      "Quiet Star"
    ];

    return names[
      Math.floor(Math.random() * names.length)
    ];
  }
},

revealIdentity: {
  type: Boolean,
  default: false
},

bio: {
  type: String,
  default: ""
},

avatar: {
  type: String,
  default: ""
}
  

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);