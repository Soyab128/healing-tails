const express = require("express");

const router = express.Router();

const {
  getAllSpaces,
  createSpace
} = require("../controllers/spaceController");

const authMiddleware = require("../middleware/authMiddleware");

// GET ALL SPACES
router.get(
  "/all",
  authMiddleware,
  getAllSpaces
);

// CREATE SPACE
router.post(
  "/create",
  authMiddleware,
  createSpace
);

module.exports = router;