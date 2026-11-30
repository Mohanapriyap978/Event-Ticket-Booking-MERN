
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EventDetails.css";

const eventData = [
  {
    id: 1,
    title: "Tech Innovation Summit",
    category: "Technology",
    date: "December 15, 2026",
    time: "10:00 AM",
    location: "Coimbatore",
    venue: "Codissia Trade Fair Complex",
    price: 499,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
    description:
      "Join industry experts and innovators to explore the latest technology trends, AI developments and future innovations."
  },
  {
    id: 2,
    title: "Music Festival",
    category: "Music",
    date: "December 20, 2026",
    time: "6:00 PM",
    location: "Chennai",
    venue: "YMCA Grounds",
    price: 799,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea",
    description:
      "Experience an exciting live music festival featuring amazing performances and entertainment."
  },
  {
    id: 3,
    title: "Startup Conference",
    category: "Business",
    date: "December 25, 2026",
    time: "9:00 AM",
    location: "Bangalore",
    venue: "Convention Centre",
    price: 599,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
    description:
      "Connect with entrepreneurs, learn about startups and explore new business opportunities."
  }
];

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = eventData.find(
    (item) => item.id === Number(id)
  );

  if (!event) {
    return <h2>Event not found!</h2>;
  }

  return (
    <div className="event-details-page">

      <button
        className="back-btn"
        onClick={() => navigate("/explore")}
      >
        ← Back to Events
      </button>

      <div className="event-details-card">

        <img
          src={event.image}
          alt={event.title}
          className="details-image"
        />

        <div className="details-content">

          <span className="details-category">
            {event.category}
          </span>

          <h1>{event.title}</h1>

          <p className="event-description">
            {event.description}
          </p>

          <div className="event-information">
            <p>📅 <strong>Date:</strong> {event.date}</p>
            <p>🕒 <strong>Time:</strong> {event.time}</p>
            <p>📍 <strong>Location:</strong> {event.location}</p>
            <p>🏢 <strong>Venue:</strong> {event.venue}</p>
          </div>

          <div className="booking-section">
            <div>
              <p>Ticket Price</p>
              <h2>₹{event.price}</h2>
            </div>

            <button
              className="book-btn"
              onClick={() => navigate(`/book/${event.id}`)}
            >
              Book Tickets
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EventDetails;
