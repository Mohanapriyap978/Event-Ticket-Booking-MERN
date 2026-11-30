
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Ticket,
  ArrowLeft
} from "lucide-react";

import { useEvents } from "../context/EventContext";

import "./EventDetails.css";

function EventDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { events } = useEvents();

  // Find selected event
  const event = events.find(
    (item) => String(item.id) === String(id)
  );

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

          <img
            src={event.image}
            alt={event.title}
          />

          <span className="event-details-category">
            {event.category}
          </span>

        </div>

        {/* Event Information */}
        <div className="event-details-content">

          <h1>{event.title}</h1>

          <p className="event-description">
            Join us for an exciting event filled with
            opportunities, experiences and unforgettable
            moments.
          </p>

          <div className="event-details-info">

            <div>
              <CalendarDays size={20} />

              <span>
                <strong>Date</strong>
                {event.date}
              </span>
            </div>

            <div>
              <MapPin size={20} />

              <span>
                <strong>Location</strong>
                {event.location}
              </span>
            </div>

            <div>
              <Ticket size={20} />

              <span>
                <strong>Ticket Price</strong>
                ₹{event.price}
              </span>
            </div>

          </div>

          <div className="event-details-booking">

            <div>
              <p>Starting from</p>
              <h2>₹{event.price}</h2>
            </div>

            <button
              onClick={() => navigate(`/book/${event.id}`)}
            >
              Book Tickets
            </button>

          </div>

        </div>

      </div>

    </main>

  );

}

export default EventDetails;
