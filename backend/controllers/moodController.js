const Mood = require("../models/Mood");

// =========================
// SAVE MOOD
// =========================
const saveMood = async (req, res) => {

  try {

    const {
      mood,
      note
    } = req.body;

    const moodEntry =
      await Mood.create({

        user: req.user,

        mood,

        note

      });

    res.status(201).json(moodEntry);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// GET USER MOODS
// =========================
const getMoods = async (req, res) => {

  try {

    const moods =
      await Mood.find({

        user: req.user

      }).sort({ createdAt: -1 });

    res.json(moods);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

module.exports = {
  saveMood,
  getMoods
};