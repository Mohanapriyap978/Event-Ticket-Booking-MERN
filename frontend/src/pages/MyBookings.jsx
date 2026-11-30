
import React from "react";

import {
  Ticket,
  CalendarDays,
  MapPin,
  Download,
  QrCode
} from "lucide-react";

import { QRCodeCanvas } from "qrcode.react";

import { useBookings } from "../context/BookingContext";

import "./MyBookings.css";

function MyBookings() {

  const { bookings } = useBookings();

  // Download ticket information
  const downloadTicket = (booking) => {

    const ticketDetails = `
EVENTEASE - DIGITAL TICKET

Event: ${booking.event}
Booking ID: ${booking.id}
Date: ${booking.date}
Location: ${booking.location}
Tickets: ${booking.tickets}
Total Amount: Rs.${booking.amount}
Status: ${booking.status}

Thank you for booking with EventEase!
    `;

    const blob = new Blob([ticketDetails], {
      type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `EventEase-${booking.id}.txt`;

    link.click();

    URL.revokeObjectURL(url);
  };

  return (

    <main className="mybookings-page">

      {/* Page Heading */}
      <div className="mybookings-heading">

        <div>
          <h1>My Tickets</h1>
          <p>
            Manage your event tickets and reservations.
          </p>
        </div>

        <div className="total-bookings">
          <Ticket size={20} />
          <span>{bookings.length} Bookings</span>
        </div>

      </div>

      {/* Booking Cards */}
      {bookings.length > 0 ? (

        <div className="my-ticket-grid">

          {bookings.map((booking) => (

            <div className="my-ticket-card" key={booking.id}>

              {/* Card Header */}
              <div className="ticket-card-header">

                <div className="ticket-icon">
                  <Ticket size={23} />
                </div>

                <span className="ticket-status">
                  {booking.status}
                </span>

              </div>

              {/* Event Details */}
              <div className="ticket-event-details">

                <h2>{booking.event}</h2>

                <p className="ticket-booking-id">
                  Booking ID: {booking.id}
                </p>

              </div>

              {/* Date and Location */}
              <div className="ticket-info-row">

                <div>
                  <CalendarDays size={18} />
                  <span>{booking.date}</span>
                </div>

                <div>
                  <MapPin size={18} />
                  <span>{booking.location}</span>
                </div>

              </div>

              {/* Ticket Summary */}
              <div className="ticket-price-details">

                <div>
                  <span>Tickets</span>
                  <strong>{booking.tickets}</strong>
                </div>

                <div>
                  <span>Total Amount</span>
                  <strong>₹{booking.amount}</strong>
                </div>

              </div>

              {/* QR Code */}
              <div className="ticket-qr-section">

                <div>
                  <QrCode size={18} />
                  <strong>Digital Ticket QR</strong>
                </div>

                <QRCodeCanvas
                  value={`EventEase|${booking.id}`}
                  size={120}
                  level="M"
                  includeMargin={true}
                />

                <p>Booking ID: {booking.id}</p>

              </div>

              {/* Download Button */}
              <button
                className="ticket-download-btn"
                onClick={() => downloadTicket(booking)}
              >
                <Download size={17} />
                Download Ticket
              </button>

            </div>

          ))}

        </div>

      ) : (

        <div className="empty-bookings">

          <Ticket size={45} />

          <h2>No Tickets Yet</h2>

          <p>
            You haven't booked any events yet.
            Explore events and book your first ticket!
          </p>

        </div>

      )}

    </main>
  );
}

export default MyBookings;
