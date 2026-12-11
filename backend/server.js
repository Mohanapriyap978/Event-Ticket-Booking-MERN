
require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

// Middleware
const errorMiddleware = require("./middleware/errorMiddleware");
const { authLimiter } = require("./middleware/rateLimitMiddleware");

const app = express();

// 1. Allowed frontend domains
const allowedOrigins = [
  "http://localhost:5173",
  "https://event-ticket-booking-mern-ad5g.vercel.app/",
  "https://event-ticket-booking-mern-6yok.vercel.app/",
  "https://event-ticket-booking-mern-frontend.vercel.app",
  "https://event-ticket-booking-mern-five.vercel.app"
];

// 2. CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log("Blocked CORS Origin:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

// 3. Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin"
    }
  })
);

// 4. CORS must be before API routes
app.use(cors(corsOptions));

// 5. Body parser
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// 6. Serve uploaded images
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// 7. Root test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EventEase Backend is Running!"
  });
});

// 8. API routes
// Apply authentication rate limiter only once
app.use("/api/auth", authLimiter, authRoutes);

app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/upload", uploadRoutes);

// 9. Handle unknown routes
app.use((req, res, next) => {
  const error = new Error(
    `Route not found: ${req.originalUrl}`
  );
  error.statusCode = 404;
  next(error);
});

// 10. Centralized error handler
app.use(errorMiddleware);

// 11. Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`EventEase Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();
