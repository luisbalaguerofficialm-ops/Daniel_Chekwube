// Middleware to validate user registration
const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;

  // Check for missing fields
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Please fill in all fields",
    });
  }

  // Check password length
  if (password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters",
    });
  }

  next();
};

module.exports = { validateRegistration };
