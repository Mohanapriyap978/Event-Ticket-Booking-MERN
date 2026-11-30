
import React from "react";

import {
  Ticket,
  CalendarDays,
  MapPin,
  Download,
  QrCode,
  XCircle
} from "lucide-react";

import { QRCodeCanvas } from "qrcode.react";
import { jsPDF } from "jspdf";

import { useBookings } from "../context/BookingContext";

import "./MyBookings.css";

function MyBookings() {

  const { bookings, cancelBooking } = useBookings();

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  );

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  );

  // Download PDF ticket
  const downloadTicket = (booking) => {

    if (booking.status === "Cancelled") {
      alert("Cancelled tickets cannot be downloaded.");
      return;
    }

    const qrCanvas = document.getElementById(
      `qr-${booking.id}`
    );

    if (!qrCanvas) {
      alert("QR code is not ready. Please try again.");
      return;
    }

    const qrImage = qrCanvas.toDataURL("image/png");

    const pdf = new jsPDF();

    // PDF Heading
    pdf.setFillColor(112, 72, 232);
    pdf.rect(0, 0, 210, 40, "F");

    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(23);
    pdf.text("EVENTEASE", 20, 20);

    pdf.setFontSize(11);
    pdf.text("DIGITAL EVENT TICKET", 20, 30);

    // Booking Details
    pdf.setTextColor(40, 35, 60);
    pdf.setFontSize(17);
    pdf.text(booking.event, 20, 58);

    pdf.setFontSize(12);

    pdf.text(`Booking ID: ${booking.id}`, 20, 76);
    pdf.text(`Date: ${booking.date}`, 20, 88);
    pdf.text(`Location: ${booking.location}`, 20, 100);
    pdf.text(`Tickets: ${booking.tickets}`, 20, 112);
    pdf.text(
      `Total Amount: Rs. ${booking.amount}`,
      20,
      124
    );
    pdf.text(`Status: ${booking.status}`, 20, 136);

    // QR Code
    pdf.addImage(qrImage, "PNG", 65, 150, 80, 80);

    pdf.setFontSize(10);
    pdf.text(
      "Present this QR code at the event entrance.",
      105,
      240,
      { align: "center" }
    );

    pdf.setFontSize(12);
    pdf.setTextColor(112, 72, 232);
    pdf.text(
      "Thank you for booking with EventEase!",
      105,
      265,
      { align: "center" }
    );

    pdf.save(`EventEase-${booking.id}.pdf`);
  };

  // Cancel booking
  const handleCancel = (booking) => {

    if (booking.status === "Cancelled") {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to cancel your booking for ${booking.event}?`
    );

    if (confirmed) {
      cancelBooking(booking.id);
      alert("Booking cancelled successfully.");
    }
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


      {/* Booking Statistics */}
      <div className="booking-stats">

        <div className="booking-stat-card">
          <span>Total Bookings</span>
          <h2>{bookings.length}</h2>
        </div>

        <div className="booking-stat-card">
          <span>Confirmed</span>
          <h2>{confirmedBookings.length}</h2>
        </div>

        <div className="booking-stat-card">
          <span>Cancelled</span>
          <h2>{cancelledBookings.length}</h2>
        </div>

      </div>


      {/* Booking Cards */}
      {bookings.length > 0 ? (

        <div className="my-ticket-grid">

          {bookings.map((booking) => (

            <div
              className={`my-ticket-card ${
                booking.status === "Cancelled"
                  ? "cancelled-ticket"
                  : ""
              }`}
              key={booking.id}
            >

              {/* Card Header */}
              <div className="ticket-card-header">

                <div className="ticket-icon">
                  <Ticket size={23} />
                </div>

                <span
                  className={`ticket-status ${
                    booking.status === "Cancelled"
                      ? "cancelled-status"
                      : ""
                  }`}
                >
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
                  <strong>
                    ₹{Number(booking.amount).toLocaleString("en-IN")}
                  </strong>
                </div>

              </div>


              {/* QR Code */}
              <div className="ticket-qr-section">

                <div>
                  <QrCode size={18} />
                  <strong>Digital Ticket QR</strong>
                </div>

                <QRCodeCanvas
                  id={`qr-${booking.id}`}
                  value={`EventEase|${booking.id}|${booking.eventId || ""}`}
                  size={120}
                  level="M"
                  includeMargin={true}
                />

                <p>Booking ID: {booking.id}</p>

                {booking.status === "Cancelled" && (
                  <p className="cancelled-message">
                    This booking has been cancelled.
                  </p>
                )}

              </div>


              {/* PDF Download */}
              <button
                className="ticket-download-btn"
                onClick={() => downloadTicket(booking)}
                disabled={booking.status === "Cancelled"}
              >
                <Download size={17} />
                Download PDF Ticket
              </button>


              {/* Cancel Booking */}
              {booking.status === "Confirmed" && (

                <button
                  className="cancel-booking-btn"
                  onClick={() => handleCancel(booking)}
                >
                  <XCircle size={17} />
                  Cancel Booking
                </button>

              )}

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
