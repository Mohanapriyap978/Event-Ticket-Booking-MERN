
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Event = require("../models/Event");

// 1. CREATE BOOKING
const createBooking = async (req, res) => {
  try {
    const { eventId } = req.body;
    const quantity = Number(req.body.quantity);

    // Validate input
    if (
      !eventId ||
      !mongoose.Types.ObjectId.isValid(eventId) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid event ID and ticket quantity."
      });
    }

    // Find event
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found."
      });
    }

    // Check ticket availability
    if (event.availableTickets < quantity) {
      return res.status(400).json({
        success: false,
        message: "Not enough tickets available."
      });
    }

    // Calculate total price
    const totalPrice = event.price * quantity;

    // Reduce available tickets safely
    const updatedEvent = await Event.findOneAndUpdate(
      {
        _id: eventId,
        availableTickets: { $gte: quantity }
      },
      {
        $inc: { availableTickets: -quantity }
      },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(400).json({
        success: false,
        message: "Tickets are no longer available."
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      event: eventId,
      quantity,
      totalPrice,
      status: "confirmed"
    });

    return res.status(201).json({
      success: true,
      message: "Tickets booked successfully!",
      booking
    });

  } catch (error) {
    console.error("Create Booking Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create booking."
    });
  }
};


// 2. GET LOGGED-IN USER BOOKINGS
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id
    })
      .populate("event")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("Get My Bookings Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings."
    });
  }
};


// 3. GET BOOKING BY ID
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID."
      });
    }

    const booking = await Booking.findOne({
      _id: id,
      user: req.user.id
    }).populate("event");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found."
      });
    }

    return res.status(200).json({
      success: true,
      booking
    });

  } catch (error) {
    console.error("Get Booking Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch booking."
    });
  }
};


// 4. CANCEL BOOKING
const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID."
      });
    }

    const booking = await Booking.findOne({
      _id: id,
      user: req.user.id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found."
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking is already cancelled."
      });
    }

    // Restore available tickets
    const event = await Event.findByIdAndUpdate(
      booking.event,
      {
        $inc: { availableTickets: booking.quantity }
      },
      { new: true }
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Associated event not found."
      });
    }

    // Update booking status
    booking.status = "cancelled";
    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully.",
      booking
    });

  } catch (error) {
    console.error("Cancel Booking Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to cancel booking."
    });
  }
};


// EXPORT FUNCTIONS
module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking
};
