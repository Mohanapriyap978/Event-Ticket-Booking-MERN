
import React from "react";
import {
  CalendarDays,
  Ticket,
  IndianRupee,
  Users,
  Plus,
  MapPin
} from "lucide-react";

import "./OrganizerDashboard.css";

const organizerEvents = [
  {
    id: 1,
    title: "Tech Innovation Summit",
    date: "15 Dec 2026",
    location: "Coimbatore",
    tickets: 120,
    revenue: 59880,
    status: "Upcoming"
  },
  {
    id: 2,
    title: "Music Festival",
    date: "20 Dec 2026",
    location: "Chennai",
    tickets: 85,
    revenue: 67915,
    status: "Upcoming"
  },
  {
    id: 3,
    title: "Startup Conference",
    date: "25 Dec 2026",
    location: "Bangalore",
    tickets: 60,
    revenue: 35940,
    status: "Upcoming"
  }
];

function OrganizerDashboard() {

  const totalEvents = organizerEvents.length;

  const totalTickets = organizerEvents.reduce(
    (sum, event) => sum + event.tickets, 0
  );

  const totalRevenue = organizerEvents.reduce(
    (sum, event) => sum + event.revenue, 0
  );

  return (
    <main className="organizer-page">

      {/* Heading */}
      <div className="organizer-heading">
        <div>
          <h1>Organizer Dashboard</h1>
          <p>Manage your events and track performance.</p>
        </div>

        <button className="create-event-btn">
          <Plus size={18} />
          Create Event
        </button>
      </div>

      {/* Statistics */}
      <div className="organizer-stats">

        <div className="organizer-stat-card">
          <div className="stat-icon purple">
            <CalendarDays />
          </div>
          <p>Total Events</p>
          <h2>{totalEvents}</h2>
        </div>

        <div className="organizer-stat-card">
          <div className="stat-icon blue">
            <Ticket />
          </div>
          <p>Tickets Sold</p>
          <h2>{totalTickets}</h2>
        </div>

        <div className="organizer-stat-card">
          <div className="stat-icon green">
            <IndianRupee />
          </div>
          <p>Total Revenue</p>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
        </div>

        <div className="organizer-stat-card">
          <div className="stat-icon orange">
            <Users />
          </div>
          <p>Active Events</p>
          <h2>{totalEvents}</h2>
        </div>

      </div>

      {/* Events Table */}
      <div className="organizer-events-section">

        <h2>My Events</h2>

        <div className="organizer-table-wrapper">
          <table className="organizer-table">

            <thead>
              <tr>
                <th>Event Name</th>
                <th>Date</th>
                <th>Location</th>
                <th>Tickets Sold</th>
                <th>Revenue</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {organizerEvents.map((event) => (

                <tr key={event.id}>
                  <td>{event.title}</td>
                  <td>{event.date}</td>
                  <td>
                    <MapPin size={14} />
                    {event.location}
                  </td>
                  <td>{event.tickets}</td>
                  <td>₹{event.revenue.toLocaleString("en-IN")}</td>
                  <td>
                    <span className="organizer-status">
                      {event.status}
                    </span>
                  </td>
                </tr>

              ))}
            </tbody>

          </table>
        </div>

      </div>

    </main>
  );
}

export default OrganizerDashboard;
