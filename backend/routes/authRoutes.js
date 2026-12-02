
const express = require("express");

const authRouter = express.Router();

const {
    registerUser,
    loginUser,
    getMe
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Registration
authRouter.post("/register", registerUser);

// Login
authRouter.post("/login", loginUser);

// Get logged-in user
authRouter.get("/me", protect, getMe);

module.exports = authRouter;
