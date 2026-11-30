
import React, { useState } from "react";
import {
  CalendarDays,
  Ticket,
  IndianRupee,
  Users,
  Plus,
  MapPin,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import { useEvents } from "../context/EventContext";
import "./OrganizerDashboard.css";

const emptyForm = {
  title: "",
  category: "Technology",
  date: "",
  location: "",
  price: "",
  image: "",
};

const categories = [
  "Technology",
  "Music",
  "Business",
  "Sports",
  "Education",
  "Art",
  "Food",
  "Other",
];

// Return today's date in YYYY-MM-DD format using local time.
function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Convert YYYY-MM-DD into a readable date.
function formatDate(dateValue) {
  if (!dateValue) return "";

  const [year, month, day] = dateValue.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  if (Number.isNaN(date.getTime())) return dateValue;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Convert a stored date into YYYY-MM-DD for the date input.
function dateToInput(dateValue) {
  if (!dateValue) return "";

  // Handle dates already stored as YYYY-MM-DD.
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return dateValue;
  }

  // Handle readable dates such as "15 Dec 2026".
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function OrganizerDashboard() {
  const {
    events = [],
    addEvent,
    updateEvent,
    deleteEvent,
  } = useEvents();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [formError, setFormError] = useState("");

  const totalEvents = events.length;

  const totalTickets = events.reduce(
    (sum, event) => sum + (Number(event.tickets) || 0),
    0
  );

  const totalRevenue = events.reduce(
    (sum, event) => sum + (Number(event.revenue) || 0),
    0
  );

  const activeEvents = events.filter(
    (event) => (event.status || "Upcoming") === "Upcoming"
  ).length;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setFormError("");
  };

  const handleCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setFormError("");
    setShowForm(true);

    // Scroll to the form after it has been displayed.
    window.setTimeout(() => {
      document
        .querySelector(".event-form-section")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError("");

    const title = form.title.trim();
    const location = form.location.trim();
    const price = Number(form.price);

    if (!title || !location || !form.date || form.price === "") {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setFormError("Please enter a valid ticket price.");
      return;
    }

    if (form.date < getTodayDate()) {
      setFormError("Please select today or a future event date.");
      return;
    }

    const eventData = {
      ...form,
      title,
      location,
      price,
      date: formatDate(form.date),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
      status:
        editingId !== null
          ? events.find((event) => event.id === editingId)?.status ||
            "Upcoming"
          : "Upcoming",
    };

    if (editingId !== null) {
      updateEvent(editingId, eventData);
    } else {
      addEvent(eventData);
    }

    closeForm();
  };

  const handleEdit = (event) => {
    const dateValue = dateToInput(event.date);

    if (!dateValue) {
      alert("Could not read the event date. Please check the event date.");
      return;
    }

    setForm({
      title: event.title || "",
      category: event.category || "Technology",
      date: dateValue,
      location: event.location || "",
      price: String(event.price ?? ""),
      image: event.image || "",
    });

    setEditingId(event.id);
    setFormError("");
    setShowForm(true);

    window.setTimeout(() => {
      document
        .querySelector(".event-form-section")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    deleteEvent(id);

    if (editingId === id) {
      closeForm();
    }
  };

  return (
    <main className="organizer-page">
      {/* Page heading */}
      <div className="organizer-heading">
        <div>
          <h1>Organizer Dashboard</h1>
          <p>Manage your events and track performance.</p>
        </div>

        <button
          type="button"
          className="create-event-btn"
          onClick={handleCreate}
        >
          <Plus size={18} />
          <span>Create Event</span>
        </button>
      </div>

      {/* Statistics */}
      <section className="organizer-stats">
        <div className="organizer-stat-card">
          <div className="stat-icon purple">
            <CalendarDays size={22} />
          </div>
          <p>Total Events</p>
          <h2>{totalEvents}</h2>
        </div>

        <div className="organizer-stat-card">
          <div className="stat-icon blue">
            <Ticket size={22} />
          </div>
          <p>Tickets Sold</p>
          <h2>{totalTickets.toLocaleString("en-IN")}</h2>
        </div>

        <div className="organizer-stat-card">
          <div className="stat-icon green">
            <IndianRupee size={22} />
          </div>
          <p>Total Revenue</p>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
        </div>

        <div className="organizer-stat-card">
          <div className="stat-icon orange">
            <Users size={22} />
          </div>
          <p>Active Events</p>
          <h2>{activeEvents}</h2>
        </div>
      </section>

      {/* Create / Edit Event Form */}
      {showForm && (
        <section className="event-form-section" id="event-form">
          <div className="event-form-heading">
            <div>
              <h2>
                {editingId !== null ? "Edit Event" : "Create New Event"}
              </h2>
              <p>
                Enter the event details below to{" "}
                {editingId !== null ? "update" : "create"} your event.
              </p>
            </div>

            <button
              type="button"
              className="close-form-btn"
              onClick={closeForm}
              aria-label="Close event form"
              title="Close form"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="event-form">
            <div className="event-form-grid">
              <label>
                Event Name <span>*</span>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter event name"
                  required
                />
              </label>

              <label>
                Category <span>*</span>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Event Date <span>*</span>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={getTodayDate()}
                  required
                />
              </label>

              <label>
                Location <span>*</span>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Enter venue or city"
                  required
                />
              </label>

              <label>
                Ticket Price (₹) <span>*</span>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Enter ticket price"
                  min="0"
                  step="0.01"
                  required
                />
              </label>

              <label>
                Event Image URL
                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="Paste image URL (optional)"
                />
              </label>
            </div>

            {formError && (
              <p className="event-form-error" role="alert">
                {formError}
              </p>
            )}

            <div className="event-form-actions">
              <button
                type="button"
                className="cancel-event-btn"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button type="submit" className="save-event-btn">
                {editingId !== null ? "Save Changes" : "Create Event"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Manage Events */}
      <section className="organizer-events-section">
        <div className="organizer-events-heading">
          <div>
            <h2>My Events</h2>
            <p>View and manage your created events.</p>
          </div>

          <span className="events-count">
            {events.length} {events.length === 1 ? "event" : "events"}
          </span>
        </div>

        <div className="organizer-table-wrapper">
          {events.length > 0 ? (
            <table className="organizer-table">
              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Date</th>
                  <th>Location</th>
                  <th>Tickets Sold</th>
                  <th>Revenue</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <div className="organizer-event-name">
                        {event.image && (
                          <img
                            src={event.image}
                            alt=""
                            onError={(imageEvent) => {
                              imageEvent.currentTarget.style.display = "none";
                            }}
                          />
                        )}
                        <span>{event.title}</span>
                      </div>
                    </td>

                    <td>{event.date}</td>

                    <td>
                      <span className="organizer-location">
                        <MapPin size={14} />
                        {event.location}
                      </span>
                    </td>

                    <td>
                      {Number(event.tickets || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      ₹{(Number(event.revenue) || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span className="organizer-status">
                        {event.status || "Upcoming"}
                      </span>
                    </td>

                    <td>
                      <div className="event-actions">
                        <button
                          type="button"
                          className="edit-event-btn"
                          onClick={() => handleEdit(event)}
                          title="Edit event"
                          aria-label={`Edit ${event.title}`}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="delete-event-btn"
                          onClick={() => handleDelete(event.id)}
                          title="Delete event"
                          aria-label={`Delete ${event.title}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="no-organizer-events">
              <CalendarDays size={44} />
              <h3>No events created yet</h3>
              <p>Click Create Event to add your first event.</p>

              <button
                type="button"
                className="create-event-btn"
                onClick={handleCreate}
              >
                <Plus size={18} />
                <span>Create Event</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default OrganizerDashboard;
