const Journal = require("../models/Journal");

// =========================
// CREATE JOURNAL
// =========================
const createJournal = async (req, res) => {

  try {

    const {
      title,
      content,
      mood,
      tags
    } = req.body;

    const entry =
      await Journal.create({

        user: req.user,

        title,

        content,

        mood,

        tags

      });

    res.status(201).json(entry);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// GET USER JOURNALS
// =========================
const getJournals = async (req, res) => {

  try {

    const journals =
      await Journal.find({

        user: req.user

      }).sort({ createdAt: -1 });

    res.json(journals);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// DELETE JOURNAL
// =========================
const deleteJournal = async (req, res) => {

  try {

    await Journal.findByIdAndDelete(
      req.params.id
    );

    res.json({
      msg: "Journal deleted"
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

module.exports = {

  createJournal,

  getJournals,

  deleteJournal

};