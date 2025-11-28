const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// Protect routes: check JWT token
const protect = async (req, res, next) => {
  let token;

  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to request (exclude password)
      req.user = await User.findById(decoded.id).select("-password");
      next();
    } else {
      return res
        .status(401)
        .json({ success: false, message: "No token provided" });
    }
  } catch (error) {
    console.error("Token validation error:", error.message);
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

module.exports = { protect };
