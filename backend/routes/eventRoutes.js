
const express = require("express");

const eventRouter = express.Router();

const {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");

const { protect } = require("../middleware/authMiddleware");

// Get all events
eventRouter.get("/", getAllEvents);

// Get single event
eventRouter.get("/:id", getEventById);

// Create event (Authentication required)
eventRouter.post("/", protect, createEvent);

// Update event (Authentication required)
eventRouter.put("/:id", protect, updateEvent);

// Delete event (Authentication required)
eventRouter.delete("/:id", protect, deleteEvent);

module.exports = eventRouter;
