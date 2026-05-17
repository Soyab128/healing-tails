const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile
} = require("../controllers/authController");

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

// CURRENT USER
router.get(
  "/me",
  authMiddleware,
  getCurrentUser
);

// UPDATE PROFILE
router.put(
  "/update-profile",
  authMiddleware,
  updateProfile
);

module.exports = router;