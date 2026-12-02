
const Event = require("../models/Event");
const mongoose = require("mongoose");

// 1. CREATE EVENT
const createEvent = async (req, res) => {
    try {
        // Only organizers can create events
        if (req.user.role !== "organizer") {
            return res.status(403).json({
                success: false,
                message: "Only organizers can create events."
            });
        }

        const {
            title,
            description,
            category,
            date,
            time,
            venue,
            price,
            totalTickets,
            image
        } = req.body;

        // Validate required fields
        if (
            !title || !description || !category ||
            !date || !time || !venue ||
            price === undefined || totalTickets === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required event details."
            });
        }

        if (
            !Number.isFinite(Number(price)) ||
            Number(price) < 0 ||
            !Number.isInteger(Number(totalTickets)) ||
            Number(totalTickets) < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid ticket price or ticket quantity."
            });
        }

        const newEvent = await Event.create({
            title,
            description,
            category,
            date,
            time,
            venue,
            price: Number(price),
            totalTickets: Number(totalTickets),
            availableTickets: Number(totalTickets),
            image: image || "",
            organizer: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Event created successfully!",
            event: newEvent
        });

    } catch (error) {
        console.error("Create Event Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create event."
        });
    }
};


// 2. GET ALL EVENTS
const getAllEvents = async (req, res) => {
    try {
        const { search, category, status } = req.query;

        let filter = {};

        // Search by event title or venue
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { venue: { $regex: search, $options: "i" } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        if (status) {
            filter.status = status;
        }

        const events = await Event.find(filter)
            .populate("organizer", "name email")
            .sort({ date: 1 });

        return res.status(200).json({
            success: true,
            count: events.length,
            events
        });

    } catch (error) {
        console.error("Get Events Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch events."
        });
    }
};


// 3. GET EVENT BY ID
const getEventById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event ID."
            });
        }

        const event = await Event.findById(id)
            .populate("organizer", "name email");

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found."
            });
        }

        return res.status(200).json({
            success: true,
            event
        });

    } catch (error) {
        console.error("Get Event Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch event."
        });
    }
};


// 4. UPDATE EVENT
const updateEvent = async (req, res) => {
    try {
        if (req.user.role !== "organizer") {
            return res.status(403).json({
                success: false,
                message: "Only organizers can update events."
            });
        }

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event ID."
            });
        }

        const event = await Event.findOne({
            _id: id,
            organizer: req.user.id
        });

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found or you are not its organizer."
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "date",
            "time",
            "venue",
            "price",
            "image",
            "status"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                event[field] = req.body[field];
            }
        });

        // Preserve tickets already sold
        if (req.body.totalTickets !== undefined) {
            const newTotal = Number(req.body.totalTickets);

            if (!Number.isInteger(newTotal) || newTotal < 1) {
                return res.status(400).json({
                    success: false,
                    message: "Total tickets must be a positive whole number."
                });
            }

            const soldTickets =
                event.totalTickets - event.availableTickets;

            if (newTotal < soldTickets) {
                return res.status(400).json({
                    success: false,
                    message: "Total tickets cannot be less than tickets already sold."
                });
            }

            event.totalTickets = newTotal;
            event.availableTickets = newTotal - soldTickets;
        }

        await event.save();

        return res.status(200).json({
            success: true,
            message: "Event updated successfully!",
            event
        });

    } catch (error) {
        console.error("Update Event Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update event."
        });
    }
};


// 5. DELETE EVENT
const deleteEvent = async (req, res) => {
    try {
        if (req.user.role !== "organizer") {
            return res.status(403).json({
                success: false,
                message: "Only organizers can delete events."
            });
        }

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event ID."
            });
        }

        const event = await Event.findOneAndDelete({
            _id: id,
            organizer: req.user.id
        });

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found or you are not its organizer."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Event deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Event Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete event."
        });
    }
};


module.exports = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
};
