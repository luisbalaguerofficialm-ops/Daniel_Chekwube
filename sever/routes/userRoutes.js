const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  deleteUser,
} = require("../controllers/userController");

const { protect } = require("../middlewares/authMiddleware");

// ----------------------------
// USER ROUTES
// ----------------------------

// GET all users (Admin or authenticated)
router.get("/", protect, getAllUsers);

// GET a single user by ID (Admin or authenticated)
router.get("/:id", protect, getUserById);

// DELETE a user (Admin only)
router.delete("/:id", protect, deleteUser);

module.exports = router;
