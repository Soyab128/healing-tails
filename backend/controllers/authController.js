const User = require("../models/User");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// =========================
// REGISTER
// =========================
const registerUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        msg: "User already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword
    });

    res.status(201).json({
      msg: "User registered successfully 🌿"
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// LOGIN
// =========================
const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        msg: "Invalid credentials"
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        msg: "Invalid credentials"
      });
    }

    // JWT token
    const token = jwt.sign(
      {
        id: user._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.json({
      token,

      user: {

  id: user._id,

  email: user.email,

  username: user.username,

  anonymousName: user.anonymousName,

  revealIdentity: user.revealIdentity,

  bio: user.bio,

  avatar: user.avatar

}
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// GET CURRENT USER
// =========================
const getCurrentUser = async (req, res) => {

  try {

    const user = await User.findById(req.user).select("-password");

    res.json(user);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

// =========================
// UPDATE PROFILE
// =========================
const updateProfile = async (req, res) => {

  try {

    const {
      username,
      bio,
      revealIdentity
    } = req.body;

    const updatedUser = await User.findByIdAndUpdate(

      req.user,

      {
        username,
        bio,
        revealIdentity
      },

      {
        new: true
      }

    ).select("-password");

    res.json(updatedUser);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      msg: "Server Error"
    });

  }

};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile
};