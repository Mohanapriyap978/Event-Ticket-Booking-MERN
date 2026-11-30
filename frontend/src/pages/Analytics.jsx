
import React from "react";
import {
  CalendarDays,
  Ticket,
  IndianRupee,
  Users,
  TrendingUp
} from "lucide-react";

import { useBookings } from "../context/BookingContext";
import "./Analytics.css";

function Analytics() {
  const { bookings } = useBookings();

  const totalBookings = bookings.length;

  const totalTickets = bookings.reduce(
    (sum, booking) => sum + Number(booking.tickets || 0),
    0
  );

  const totalRevenue = bookings.reduce(
    (sum, booking) => sum + Number(booking.amount || 0),
    0
  );

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const eventStats = bookings.reduce((stats, booking) => {
    const name = booking.event;
    stats[name] = (stats[name] || 0) + Number(booking.tickets || 0);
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
          <span>Total tickets booked</span>
        </div>

        <div className="analytics-card">
          <div className="analytics-icon green">
            <IndianRupee />
          </div>
          <p>Total Revenue</p>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          <span>Based on recorded bookings</span>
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
                  <strong>{count} tickets</strong>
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
            No booking statistics available yet.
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
                {[...bookings].reverse().map((booking) => (

                  <tr key={booking.id}>
                    <td>{booking.id}</td>
                    <td>{booking.event}</td>
                    <td>{booking.tickets}</td>
                    <td>₹{booking.amount}</td>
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
