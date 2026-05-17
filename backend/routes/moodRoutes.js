const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const {

  saveMood,

  getMoods

} = require(
  "../controllers/moodController"
);

// SAVE MOOD
router.post(
  "/",
  authMiddleware,
  saveMood
);

// GET MOODS
router.get(
  "/",
  authMiddleware,
  getMoods
);

module.exports = router;