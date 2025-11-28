const User = require("../models/userModel");

// Get all users (Admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Hide passwords
    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error("getAllUsers error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get a single user by ID (Admin or authorized user)
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password"); // Hide password

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("getUserById error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Delete a user (Admin only)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error("🚨 deleteUser error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Export in CommonJS
module.exports = {
  getAllUsers,
  getUserById, // 
  deleteUser,
};
