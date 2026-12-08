
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import "./ExploreEvents.css";

const ExploreEvents = () => {
  const { events } = useEvents();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  const categories = [
    "All",
    "Technology",
    "Music",
    "Business"
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="explore-page">

      <h1>Explore Events</h1>
      <p>Discover exciting events around you.</p>

      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-filters">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active" : ""}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="event-grid">

        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div className="event-card" key={event.id}>

              {/* <img
                src={event.image}
                alt={event.title}
              /> */}
              
             <img
  src={event.image}
  alt={event.title}
  className="event-card-image"
  onLoad={() => {
    console.log("IMAGE LOADED:", event.image);
  }}
  onError={(e) => {
    console.log("IMAGE FAILED:", event.image);
    console.log("ACTUAL SRC:", e.currentTarget.src);
  }}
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
