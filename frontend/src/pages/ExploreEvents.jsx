
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ExploreEvents.css";

const events = [
  {
    id: 1,
    title: "Tech Innovation Summit",
    category: "Technology",
    date: "December 15, 2026",
    location: "Coimbatore",
    price: 499,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87"
  },
  {
    id: 2,
    title: "Music Festival",
    category: "Music",
    date: "December 20, 2026",
    location: "Chennai",
    price: 799,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea"
  },
  {
    id: 3,
    title: "Startup Conference",
    category: "Business",
    date: "December 25, 2026",
    location: "Bangalore",
    price: 599,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865"
  }
];

const ExploreEvents = () => {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  // Search and category filtering
  const filteredEvents = events.filter((event) => {

    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="explore-page">

      <h1>Explore Events</h1>

      <p>Discover exciting events around you.</p>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filters */}
      <div className="category-filters">

        {["All", "Technology", "Music", "Business"].map((item) => (

          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active" : ""}
          >
            {item}
          </button>

        ))}

      </div>

      {/* Event Cards */}
      <div className="event-grid">

        {filteredEvents.length > 0 ? (

          filteredEvents.map((event) => (

            <div className="event-card" key={event.id}>

              <img
                src={event.image}
                alt={event.title}
              />

              <div className="event-info">

                <span>{event.category}</span>

                <h3>{event.title}</h3>

                <p>📅 {event.date}</p>

                <p>📍 {event.location}</p>

                <h4>₹{event.price}</h4>

                <button
                  onClick={() => navigate(`/event/${event.id}`)}
                >
                  View Details
                </button>

              </div>

            </div>

          ))

        ) : (

          <p>No events found.</p>

        )}

      </div>

    </div>
  );
};

export default ExploreEvents;
