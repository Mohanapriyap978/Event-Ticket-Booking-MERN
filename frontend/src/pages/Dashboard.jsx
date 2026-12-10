
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CalendarDays,
  Ticket,
  Users,
  IndianRupee,
  Search
} from "lucide-react";

import SystemBanner from "../components/SystemBanner";
import EventCard from "../components/EventCard";
import { useEvents } from "../context/EventContext";

function formatDate(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return dateValue;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function Dashboard() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  // Fetch actual events from MongoDB
  const { events, loading, error } = useEvents();

  // Prepare events for EventCard
  const upcomingEvents = events
    .filter((event) => {
      const status = (event.status || "upcoming").toLowerCase();
      return status === "upcoming";
    })
    .map((event) => ({
      ...event,
      date: formatDate(event.date),
      location: event.location || event.venue,
      available: Number(event.availableTickets || 0)
    }));

  // Search and category filtering
  const filteredEvents = upcomingEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      (event.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  // Dynamic statistics
  const totalEvents = upcomingEvents.length;

  const ticketsSold = upcomingEvents.reduce(
    (sum, event) => sum + Number(event.tickets || 0),
    0
  );

  const totalRevenue = upcomingEvents.reduce(
    (sum, event) => sum + Number(event.revenue || 0),
    0
  );

  const availableTickets = upcomingEvents.reduce(
    (sum, event) => sum + Number(event.available || 0),
    0
  );

  const stats = [
    {
      label: "Total Events",
      value: totalEvents,
      icon: CalendarDays
    },
    {
      label: "Tickets Sold",
      value: ticketsSold.toLocaleString("en-IN"),
      icon: Ticket
    },
    {
      label: "Available Tickets",
      value: availableTickets.toLocaleString("en-IN"),
      icon: Users
    },
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee
    }
  ];

  return (
    <main className="dashboard">

      <SystemBanner />

      <div className="page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Manage your events and discover experiences.</p>
        </div>

        <button
          type="button"
          className="create-button"
          onClick={() => navigate("/organizers")}
        >
          + Create Event
        </button>
      </div>

      {/* Dynamic Statistics */}
      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.label}>
              <div className="stat-icon">
                <Icon size={22} />
              </div>

              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
            </div>
          );
        })}
      </div>

      {/* Upcoming Events */}
      <div className="section-heading">
        <div>
          <h2>Upcoming Events</h2>
          <p>Explore what's happening next.</p>
        </div>
      </div>

      {/* Search and Category Filter */}
      <div className="event-filters">

        <div className="event-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search your favourite events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Music">Music</option>
          <option value="Business">Business</option>
        </select>

      </div>

      {/* Event Cards */}
      <div className="events-grid">

        {loading ? (
          <p>Loading events...</p>
        ) : error ? (
          <p className="no-events">{error}</p>
        ) : filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard
              key={event._id || event.id}
              event={event}
            />
          ))
        ) : (
          <p className="no-events">
            No events found. Try another search!
          </p>
        )}

      </div>

    </main>
  );
}

export default Dashboard;
