
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Event title is required"],
            trim: true
        },

        description: {
            type: String,
            required: [true, "Event description is required"]
        },

        category: {
            type: String,
            required: [true, "Event category is required"]
        },

        date: {
            type: Date,
            required: [true, "Event date is required"]
        },

        time: {
            type: String,
            required: [true, "Event time is required"]
        },

        venue: {
            type: String,
            required: [true, "Event venue is required"],
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        totalTickets: {
            type: Number,
            required: true,
            min: 1
        },

        availableTickets: {
            type: Number,
            required: true,
            min: 0
        },

        image: {
            type: String,
            default: ""
        },

        organizer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        status: {
            type: String,
            enum: ["upcoming", "completed", "cancelled"],
            default: "upcoming"
        }
    },
    {
        timestamps: true
    }
);

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;
