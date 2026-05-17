const express = require("express");

const router = express.Router();

const {
  saveReflection,
  getReflection
} = require("../controllers/reflectionController");

const authMiddleware = require("../middleware/authMiddleware");

// SAVE REFLECTION
router.post(
  "/",
  authMiddleware,
  saveReflection
);

// GET REFLECTION
router.get(
  "/",
  authMiddleware,
  getReflection
);

module.exports = router;