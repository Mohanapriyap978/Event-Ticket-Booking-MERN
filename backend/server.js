
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const { authLimiter } = require("./middleware/rateLimitMiddleware");

const app = express();

// Security and common middleware
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://event-ticket-booking-mern-five.vercel.app"
  ],
  credentials: true
}));
app.use(express.json({ limit: "10kb" }));

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/auth", authLimiter, authRoutes);

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "EventEase Backend is Running!"
    });
});


// app.get("/api/auth/test-limit", (req, res) => {
//     res.status(200).json({
//         success: true,
//         message: "Request allowed"
//     });
// });

// Handle unknown routes
app.use((req, res, next) => {
    const error = new Error("Route not found.");
    error.statusCode = 404;
    next(error);
});

// Centralized error handler (must be last)
app.use(errorMiddleware);

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`EventEase Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
