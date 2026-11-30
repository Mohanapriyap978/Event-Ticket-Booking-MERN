
import React, { useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Ticket,
  ArrowLeft
} from "lucide-react";

import { useBookings } from "../context/BookingContext";
import { useEvents } from "../context/EventContext";

import "./TicketBooking.css";

const TicketBooking = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const { addBooking } = useBookings();
  const { events } = useEvents();

  const [quantity, setQuantity] = useState(1);

  // Find event using shared EventContext
  const event = events.find(
    (item) => String(item.id) === String(id)
  );

  // Event not found
  if (!event) {
    return (
      <main className="booking-page">

        <h2>Event Not Found!</h2>

        <p>
          This event may have been deleted or does not exist.
        </p>

        <button
          onClick={() => navigate("/explore")}
        >
          Back to Events
        </button>

      </main>
    );
  }

  // Calculate total amount
  const total = Number(event.price) * quantity;

  // Decrease ticket quantity
  const decreaseQuantity = () => {
    setQuantity((previous) =>
      Math.max(1, previous - 1)
    );
  };

  // Increase ticket quantity
  const increaseQuantity = () => {
    setQuantity((previous) =>
      Math.min(10, previous + 1)
    );
  };

  // Confirm booking
  const handleBooking = () => {

    if (!Number.isFinite(Number(event.price)) || Number(event.price) < 0) {
      alert("Invalid ticket price.");
      return;
    }

    addBooking(event, quantity);

    alert("Booking confirmed successfully!");

    navigate("/bookings");
  };

  return (

    <main className="booking-page">

      {/* Back Button */}
      <button
        className="booking-back"
        onClick={() => navigate(`/event/${event.id}`)}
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

        {/* =========================
            EVENT INFORMATION
        ========================= */}

        <div className="booking-event-card">

          <img
            src={event.image}
            alt={event.title}
          />

          <div className="booking-event-info">

            <span>Event Details</span>

            <h2>{event.title}</h2>

            <p>
              <CalendarDays size={16} />
              {event.date}
            </p>

            <p>
              <MapPin size={16} />
              {event.location}
            </p>

            <h3>
              ₹{Number(event.price).toLocaleString("en-IN")} / ticket
            </h3>

          </div>

        </div>


        {/* =========================
            BOOKING SUMMARY
        ========================= */}

        <div className="booking-summary">

          <h2>Booking Summary</h2>


          {/* Ticket Quantity */}
          <div className="ticket-selector">

            <span>Number of Tickets</span>

            <div className="quantity-control">

              <button
                type="button"
                onClick={decreaseQuantity}
                disabled={quantity === 1}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={increaseQuantity}
                disabled={quantity === 10}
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
                ₹{Number(event.price).toLocaleString("en-IN")}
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


          {/* Confirm Booking */}
          <button
            className="confirm-booking-btn"
            onClick={handleBooking}
          >
            <Ticket size={18} />

            Confirm Booking – ₹
            {total.toLocaleString("en-IN")}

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
