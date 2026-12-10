
import React, { useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Ticket,
  ArrowLeft,
  Clock,
} from "lucide-react";

import { useEvents } from "../context/EventContext";
import API from "../services/api";

import "./TicketBooking.css";

const TicketBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { events, loading } = useEvents();

  const [quantity, setQuantity] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");

  // Find selected event using MongoDB ID
  const event = events.find(
    (item) => String(item._id || item.id) === String(id)
  );

  // Loading state
  if (loading) {
    return (
      <main className="booking-page">
        <p>Loading event details...</p>
      </main>
    );
  }

  // Event not found
  if (!event) {
    return (
      <main className="booking-page">
        <h2>Event Not Found!</h2>

        <p>
          This event may have been deleted or does not exist.
        </p>

        <button onClick={() => navigate("/explore")}>
          Back to Events
        </button>
      </main>
    );
  }

  // Event information
  const eventId = String(event._id || event.id);

  const availableTickets = Number(
    event.availableTickets ??
    (
      Number(event.totalTickets || 0) -
      Number(event.tickets || 0)
    )
  );

  const price = Number(event.price);
  const total = price * quantity;

  // Image URL
  const imageUrl = event.image
    ? event.image.startsWith("http")
      ? event.image
      : `https://event-ticket-booking-mern-hlg1.onrender.com/${
          event.image.startsWith("/") ? "" : "/"
        }${event.image}`
    : "";

  // Decrease quantity
  const decreaseQuantity = () => {
    setQuantity((previous) => Math.max(1, previous - 1));
  };

  // Increase quantity
  const increaseQuantity = () => {
    setQuantity((previous) =>
      Math.min(10, availableTickets, previous + 1)
    );
  };

  // Create booking in MongoDB
  const handleBooking = async () => {
    try {
      setError("");

      // Prevent multiple submissions
      if (bookingLoading) return;

      // Check authentication
      const token = localStorage.getItem("eventease_token");

      if (!token) {
        navigate("/signin");
        return;
      }

      // Validate event ID
      if (!eventId || eventId === "undefined") {
        setError("Invalid event ID.");
        return;
      }

      // Validate price
      if (!Number.isFinite(price) || price < 0) {
        setError("Invalid ticket price.");
        return;
      }

      // Validate quantity
      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10
      ) {
        setError("Please select a valid ticket quantity.");
        return;
      }

      // Check availability
      if (
        !Number.isFinite(availableTickets) ||
        availableTickets < 1 ||
        quantity > availableTickets
      ) {
        setError("Not enough tickets available.");
        return;
      }

      setBookingLoading(true);

      // Debug information
      console.log("Booking Event ID:", eventId);
      console.log("Booking Quantity:", quantity);

      // Send booking request to backend
      const response = await API.post(
        "/bookings",
        {
          eventId: eventId,
          quantity: Number(quantity),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        alert("Booking confirmed successfully!");

        // Navigate to My Bookings
        navigate("/bookings");
      } else {
        setError(
          response.data.message || "Booking failed."
        );
      }

    } catch (err) {
      console.error("Booking Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to complete booking. Please try again."
      );

    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <main className="booking-page">

      {/* Back Button */}
      <button
        className="booking-back"
        onClick={() => navigate(`/event/${eventId}`)}
      >
        <ArrowLeft size={18} />
        Back to Event
      </button>

      {/* Page Heading */}
      <h1>Book Your Tickets</h1>

      <p className="booking-subtitle">
        Complete your booking and get ready for the event.
      </p>

      <div className="booking-container">

        {/* Event Information */}
        <div className="booking-event-card">

          {imageUrl ? (
            <img
              src={imageUrl}
              alt={event.title}
            />
          ) : (
            <div className="booking-image-placeholder">
              <Ticket size={40} />
              <p>Event Image</p>
            </div>
          )}

          <div className="booking-event-info">

            <span>Event Details</span>

            <h2>{event.title}</h2>

            <p>
              <CalendarDays size={16} />
              {new Date(event.date).toLocaleDateString("en-IN")}
            </p>

            <p>
              <Clock size={16} />
              {event.time || "Time not specified"}
            </p>

            <p>
              <MapPin size={16} />
              {event.venue || event.location}
            </p>

            <h3>
              ₹{price.toLocaleString("en-IN")} / ticket
            </h3>

            <p>
              Available Tickets: {availableTickets}
            </p>

          </div>
        </div>

        {/* Booking Summary */}
        <div className="booking-summary">

          <h2>Booking Summary</h2>

          {/* Ticket Quantity */}
          <div className="ticket-selector">

            <span>Number of Tickets</span>

            <div className="quantity-control">

              <button
                type="button"
                onClick={decreaseQuantity}
                disabled={quantity === 1 || bookingLoading}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
                disabled={
                  bookingLoading ||
                  quantity >= 10 ||
                  quantity >= availableTickets
                }
              >
                +
              </button>

            </div>

          </div>

          {/* Price Details */}
          <div className="price-details">

            <div>
              <span>Ticket Price</span>

              <strong>
                ₹{price.toLocaleString("en-IN")}
              </strong>
            </div>

            <div>
              <span>Quantity</span>

              <strong>{quantity}</strong>
            </div>

            <div className="total-price">

              <span>Total Amount</span>

              <strong>
                ₹{total.toLocaleString("en-IN")}
              </strong>

            </div>

          </div>

          {/* Error Message */}
          {error && (
            <p className="booking-error">
              {error}
            </p>
          )}

          {/* Confirm Booking */}
          <button
            className="confirm-booking-btn"
            onClick={handleBooking}
            disabled={
              bookingLoading ||
              availableTickets < 1 ||
              quantity > availableTickets
            }
          >
            <Ticket size={18} />

            {bookingLoading
              ? "Processing..."
              : `Confirm Booking – ₹${total.toLocaleString("en-IN")}`}
          </button>

          <p className="booking-note">
            Your booking will be saved in My Bookings.
          </p>

        </div>

      </div>

    </main>
  );
};

export default TicketBooking;
