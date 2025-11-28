const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");
const { validateRegistration } = require("../middlewares/validateUser");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Register
router.post("/register", validateRegistration, registerUser);

// Login
router.post("/login", loginUser);

// Protected test route
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to your profile",
    user: req.user,
  });
});

// Logout (Backend-only)
router.post("/logout", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logged out successfully. Please discard your token.",
  });
});

module.exports = router;
