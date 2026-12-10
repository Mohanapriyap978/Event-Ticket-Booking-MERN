
import React, { useEffect, useState } from "react";

import {
  CalendarDays,
  Ticket,
  IndianRupee,
  Users,
  TrendingUp
} from "lucide-react";

import API from "../services/api";
import "./Analytics.css";

function Analytics() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch actual bookings from MongoDB
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("eventease_token");

      if (!token) {
        setError("Please login to view analytics.");
        return;
      }

      const response = await API.get("/bookings/my-bookings", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = response.data.bookings || [];

      const formattedBookings = data.map((booking) => ({
        id: booking._id,
        event: booking.event?.title || "Event Unavailable",
        tickets: Number(booking.quantity || 0),
        amount: Number(booking.totalPrice || 0),
        status:
          booking.status?.toLowerCase() === "cancelled"
            ? "Cancelled"
            : "Confirmed"
      }));

      setBookings(formattedBookings);
    } catch (err) {
      console.error("Analytics error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load analytics. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <main className="analytics-page">
        <h2>Loading analytics...</h2>
      </main>
    );
  }

  if (error) {
    return (
      <main className="analytics-page">
        <h2>{error}</h2>
        <button onClick={fetchBookings}>Try Again</button>
      </main>
    );
  }

  // Only confirmed bookings count towards sales and revenue
  const confirmed = bookings.filter(
    (booking) => booking.status === "Confirmed"
  );

  const totalBookings = bookings.length;

  const totalTickets = confirmed.reduce(
    (sum, booking) => sum + booking.tickets,
    0
  );

  const totalRevenue = confirmed.reduce(
    (sum, booking) => sum + booking.amount,
    0
  );

  const confirmedBookings = confirmed.length;

  // Event-wise ticket statistics
  const eventStats = confirmed.reduce((stats, booking) => {
    const name = booking.event;
    stats[name] = (stats[name] || 0) + booking.tickets;
    return stats;
  }, {});

  const maxTickets = Math.max(1, ...Object.values(eventStats));

  return (
    <main className="analytics-page">

      <div className="analytics-heading">
        <div>
          <h1>Analytics Overview</h1>
          <p>Track your event bookings and performance.</p>
        </div>

        <div className="analytics-date">
          <CalendarDays size={18} />
          <span>All Bookings</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="analytics-stats">

        <div className="analytics-card">
          <div className="analytics-icon purple">
            <CalendarDays />
          </div>
          <p>Total Bookings</p>
          <h2>{totalBookings}</h2>
          <span>All recorded bookings</span>
        </div>

        <div className="analytics-card">
          <div className="analytics-icon blue">
            <Ticket />
          </div>
          <p>Tickets Sold</p>
          <h2>{totalTickets}</h2>
          <span>Confirmed tickets</span>
        </div>

        <div className="analytics-card">
          <div className="analytics-icon green">
            <IndianRupee />
          </div>
          <p>Total Revenue</p>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          <span>From confirmed bookings</span>
        </div>

        <div className="analytics-card">
          <div className="analytics-icon orange">
            <Users />
          </div>
          <p>Confirmed Bookings</p>
          <h2>{confirmedBookings}</h2>
          <span>Successfully confirmed</span>
        </div>

      </div>

      {/* Event Statistics */}
      <div className="analytics-chart-card">

        <div className="chart-heading">
          <div>
            <h2>Event Booking Statistics</h2>
            <p>Tickets booked for each event</p>
          </div>

          <TrendingUp color="#7048e8" size={24} />
        </div>

        {Object.keys(eventStats).length > 0 ? (

          <div className="event-bars">

            {Object.entries(eventStats).map(([name, count]) => (

              <div className="event-bar-item" key={name}>

                <div className="event-bar-label">
                  <span>{name}</span>
                  <strong>
                    {count} {count === 1 ? "ticket" : "tickets"}
                  </strong>
                </div>

                <div className="event-bar-track">
                  <div
                    className="event-bar-fill"
                    style={{
                      width: `${(count / maxTickets) * 100}%`
                    }}
                  />
                </div>

              </div>

            ))}

          </div>

        ) : (
          <p className="analytics-empty">
            No confirmed booking statistics available yet.
          </p>
        )}

      </div>

      {/* Recent Bookings */}
      <div className="recent-analytics">

        <h2>Recent Bookings</h2>

        {bookings.length > 0 ? (

          <div className="analytics-table-wrapper">
            <table className="analytics-table">

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Event</th>
                  <th>Tickets</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (

                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.event}</td>
                    <td>{booking.tickets}</td>
                    <td>
                      ₹{booking.amount.toLocaleString("en-IN")}
                    </td>
                    <td>
                      <span className="analytics-status">
                        {booking.status}
                      </span>
                    </td>
                  </tr>

                ))}
              </tbody>

            </table>
          </div>

        ) : (
          <p className="analytics-empty">No bookings found.</p>
        )}

      </div>

    </main>
  );
}

export default Analytics;
