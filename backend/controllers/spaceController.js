const Space = require("../models/Space");

// =========================
// GET ALL SPACES
// =========================
const getAllSpaces = async (req, res) => {

  try {

    const spaces = await Space.find().sort({
      createdAt: -1
    });

    res.json(spaces);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// CREATE SPACE
// =========================
const createSpace = async (req, res) => {

  try {

    const { name } = req.body;

    // Check existing
    const existing = await Space.findOne({ name });

    if (existing) {
      return res.status(400).json({
        msg: "Community already exists"
      });
    }

    const newSpace = await Space.create({
      name
    });

    console.log("Community Created:", newSpace);

    res.status(201).json(newSpace);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

module.exports = {
  getAllSpaces,
  createSpace
};