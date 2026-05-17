const Reflection = require("../models/Reflection");

// =========================
// SAVE REFLECTION
// =========================
const saveReflection = async (req, res) => {

  try {

    const { text } = req.body;

    // Check existing reflection
    let reflection = await Reflection.findOne({
      user: req.user
    });

    // Update existing
    if (reflection) {

      reflection.text = text;

      await reflection.save();

    } else {

      // Create new
      reflection = await Reflection.create({
        user: req.user,
        text
      });

    }

    res.json({
      msg: "Reflection saved 💚"
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// GET REFLECTION
// =========================
const getReflection = async (req, res) => {

  try {

    const reflection = await Reflection.findOne({
      user: req.user
    });

    if (!reflection) {
      return res.json({});
    }

    res.json(reflection);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

module.exports = {
  saveReflection,
  getReflection
};