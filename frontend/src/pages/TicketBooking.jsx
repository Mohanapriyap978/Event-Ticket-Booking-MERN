
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBookings } from "../context/BookingContext";
import "./TicketBooking.css";

const events = [
  {
    id: 1,
    title: "Tech Innovation Summit",
    date: "December 15, 2026",
    location: "Coimbatore",
    price: 499,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87"
  },
  {
    id: 2,
    title: "Music Festival",
    date: "December 20, 2026",
    location: "Chennai",
    price: 799,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea"
  },
  {
    id: 3,
    title: "Startup Conference",
    date: "December 25, 2026",
    location: "Bangalore",
    price: 599,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865"
  }
];

const TicketBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking } = useBookings();

  const [quantity, setQuantity] = useState(1);

  const event = events.find(
    (item) => item.id === Number(id)
  );

  if (!event) {
    return (
      <div className="booking-page">
        <h2>Event not found!</h2>
        <button onClick={() => navigate("/explore")}>
          Back to Events
        </button>
      </div>
    );
  }

  const total = event.price * quantity;

  const decreaseQuantity = () => {
    setQuantity((previous) => Math.max(1, previous - 1));
  };

  const increaseQuantity = () => {
    setQuantity((previous) => Math.min(10, previous + 1));
  };

  const handleBooking = () => {
    addBooking(event, quantity);

    alert("Booking confirmed successfully!");

    navigate("/bookings");
  };

  return (
    <div className="booking-page">

      <button
        className="booking-back"
        onClick={() => navigate(`/event/${event.id}`)}
      >
        ← Back to Event
      </button>

      <h1>Book Your Tickets</h1>
      <p className="booking-subtitle">
        Complete your booking and get ready for the event.
      </p>

      <div className="booking-container">

        {/* Event Information */}
        <div className="booking-event-card">

          <img src={event.image} alt={event.title} />

          <div className="booking-event-info">
            <span>Event Details</span>

            <h2>{event.title}</h2>

            <p>📅 {event.date}</p>
            <p>📍 {event.location}</p>

            <h3>₹{event.price} / ticket</h3>
          </div>

        </div>

        {/* Booking Summary */}
        <div className="booking-summary">

          <h2>Booking Summary</h2>

          <div className="ticket-selector">
            <span>Number of Tickets</span>

            <div className="quantity-control">

              <button
                onClick={decreaseQuantity}
                disabled={quantity === 1}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                onClick={increaseQuantity}
                disabled={quantity === 10}
              >
                +
              </button>

            </div>
          </div>

          <div className="price-details">

            <div>
              <span>Ticket Price</span>
              <strong>₹{event.price}</strong>
            </div>

            <div>
              <span>Quantity</span>
              <strong>{quantity}</strong>
            </div>

            <div className="total-price">
              <span>Total Amount</span>
              <strong>₹{total}</strong>
            </div>

          </div>

          <button
            className="confirm-booking-btn"
            onClick={handleBooking}
          >
            Confirm Booking – ₹{total}
          </button>

          <p className="booking-note">
            Your booking will be saved in My Bookings.
          </p>

        </div>

      </div>
    </div>
  );
};

export default TicketBooking;
