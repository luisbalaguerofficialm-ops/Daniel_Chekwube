// app.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const app = express();

// Import routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

// Middlewares
app.use(express.json());
app.use(cors());

// Default Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the REST API",
    availableRoutes: {
      Auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
      },
      Users: {
        getAll: "GET /api/users",
        getOne: "GET /api/users/:id",
        delete: "DELETE /api/users/:id",
      },
    },
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

//Error handling for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {});

    console.log(" Database connected successfully");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (err) {
    console.error("Database connection error:", err.message);
    process.exit(1);
  }
};

start();

module.exports = app;
