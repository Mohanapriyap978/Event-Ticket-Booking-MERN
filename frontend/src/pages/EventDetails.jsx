
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Ticket,
  ArrowLeft,
  Clock,
  Users
} from "lucide-react";

import { useEvents } from "../context/EventContext";

import "./EventDetails.css";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { events, loading, error } = useEvents();

  // Find event using MongoDB ID
  const event = events.find(
    (item) => String(item.id || item._id) === String(id)
  );

  // Loading state
  if (loading) {
    return (
      <main className="event-details-page">
        <p>Loading event details...</p>
      </main>
    );
  }

  // Error state
  if (error) {
    return (
      <main className="event-details-page">
        <h2>Unable to Load Event</h2>
        <p>{error}</p>
        <button onClick={() => navigate("/explore")}>
          Explore Events
        </button>
      </main>
    );
  }

  // Event not found
  if (!event) {
    return (
      <main className="event-details-page">
        <h2>Event Not Found</h2>
        <p>The event you are looking for does not exist.</p>

        <button onClick={() => navigate("/explore")}>
          Explore Events
        </button>
      </main>
    );
  }

  // Format date
  const formattedDate = event.date
    ? new Date(event.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "Date not available";

  // Image URL
  const imageUrl = event.image
    ? event.image.startsWith("http")
      ? event.image
      : `https://event-ticket-booking-mern-hlg1.onrender.com/${event.image.startsWith("/") ? "" : "/"}${event.image}`
    : "";

  const availableTickets =
    event.availableTickets ??
    (event.totalTickets != null
      ? event.totalTickets - (event.tickets || 0)
      : null);

  return (
    <main className="event-details-page">

      <button
        className="back-button"
        onClick={() => navigate("/explore")}
      >
        <ArrowLeft size={18} />
        Back to Events
      </button>

      <div className="event-details-card">

        {/* Event Image */}
        <div className="event-details-image">

          {imageUrl ? (
            <img
              src={imageUrl}
              alt={event.title}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="event-image-placeholder">
              <Ticket size={48} />
              <p>Event Image</p>
            </div>
          )}

          <span className="event-details-category">
            {event.category}
          </span>

        </div>

        {/* Event Information */}
        <div className="event-details-content">

          <h1>{event.title}</h1>

          <p className="event-description">
            {event.description || "Event description is not available."}
          </p>

          <div className="event-details-info">

            <div>
              <CalendarDays size={20} />
              <span>
                <strong>Date</strong>
                {formattedDate}
              </span>
            </div>

            <div>
              <Clock size={20} />
              <span>
                <strong>Time</strong>
                {event.time || "Not specified"}
              </span>
            </div>

            <div>
              <MapPin size={20} />
              <span>
                <strong>Location</strong>
                {event.venue || event.location || "Not specified"}
              </span>
            </div>

            <div>
              <Ticket size={20} />
              <span>
                <strong>Ticket Price</strong>
                ₹{event.price}
              </span>
            </div>

            <div>
              <Users size={20} />
              <span>
                <strong>Available Tickets</strong>
                {availableTickets ?? "Not available"}
              </span>
            </div>

          </div>

          {/* Booking Section */}
          <div className="event-details-booking">

            <div>
              <p>Starting from</p>
              <h2>₹{event.price}</h2>
            </div>

            <button
              disabled={availableTickets === 0}
              onClick={() => navigate(`/book/${event.id || event._id}`)}
            >
              {availableTickets === 0
                ? "Sold Out"
                : "Book Tickets"}
            </button>

          </div>

        </div>

      </div>

    </main>
  );
};

export default EventDetails;
