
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
  X
} from "lucide-react";

import { useEvents } from "../context/EventContext";

import "./OrganizerDashboard.css";

// Initial form values
const emptyForm = {
  title: "",
  category: "Technology",
  date: "",
  location: "",
  price: "",
  image: ""
};

function OrganizerDashboard() {

  const {
    events,
    addEvent,
    updateEvent,
    deleteEvent
  } = useEvents();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  // Calculate dashboard statistics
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
    (event) => event.status === "Upcoming"
  ).length;

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Convert date into readable format
  const formatDate = (dateValue) => {
    const date = new Date(`${dateValue}T00:00:00`);

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Create or update event
  const handleSubmit = (e) => {
    e.preventDefault();

    const eventData = {
      ...form,
      title: form.title.trim(),
      location: form.location.trim(),
      price: Number(form.price),
      date: formatDate(form.date),
      image: form.image.trim() ||
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87"
    };

    if (
      !eventData.title ||
      !eventData.location ||
      !eventData.date ||
      eventData.price < 0 ||
      !Number.isFinite(eventData.price)
    ) {
      alert("Please enter valid event details.");
      return;
    }

    if (editingId !== null) {

      updateEvent(editingId, eventData);

      alert("Event updated successfully!");

    } else {

      addEvent(eventData);

      alert("Event created successfully!");

    }

    closeForm();
  };

  // Open edit form
  const handleEdit = (event) => {

    const parsedDate = new Date(event.date);

    if (Number.isNaN(parsedDate.getTime())) {
      alert("Invalid event date.");
      return;
    }

    const year = parsedDate.getFullYear();

    const month = String(
      parsedDate.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      parsedDate.getDate()
    ).padStart(2, "0");

    setForm({
      title: event.title,
      category: event.category,
      date: `${year}-${month}-${day}`,
      location: event.location,
      price: String(event.price),
      image: event.image || ""
    });

    setEditingId(event.id);

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete event
  const handleDelete = (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (confirmed) {

      deleteEvent(id);

      if (editingId === id) {
        closeForm();
      }

      alert("Event deleted successfully!");
    }
  };

  // Open create form
  const handleCreate = () => {

    setEditingId(null);

    setForm(emptyForm);

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Close and reset form
  const closeForm = () => {

    setShowForm(false);

    setEditingId(null);

    setForm(emptyForm);
  };

  return (

    <main className="organizer-page">

      {/* =========================
          PAGE HEADING
      ========================= */}

      <div className="organizer-heading">

        <div>
          <h1>Organizer Dashboard</h1>

          <p>
            Manage your events and track performance.
          </p>
        </div>

        <button
          className="create-event-btn"
          onClick={handleCreate}
        >
          <Plus size={18} />

          Create Event
        </button>

      </div>


      {/* =========================
          STATISTICS CARDS
      ========================= */}

      <div className="organizer-stats">

        {/* Total Events */}
        <div className="organizer-stat-card">

          <div className="stat-icon purple">
            <CalendarDays />
          </div>

          <p>Total Events</p>

          <h2>{totalEvents}</h2>

        </div>


        {/* Tickets Sold */}
        <div className="organizer-stat-card">

          <div className="stat-icon blue">
            <Ticket />
          </div>

          <p>Tickets Sold</p>

          <h2>{totalTickets}</h2>

        </div>


        {/* Revenue */}
        <div className="organizer-stat-card">

          <div className="stat-icon green">
            <IndianRupee />
          </div>

          <p>Total Revenue</p>

          <h2>
            ₹{totalRevenue.toLocaleString("en-IN")}
          </h2>

        </div>


        {/* Active Events */}
        <div className="organizer-stat-card">

          <div className="stat-icon orange">
            <Users />
          </div>

          <p>Active Events</p>

          <h2>{activeEvents}</h2>

        </div>

      </div>


      {/* =========================
          CREATE / EDIT EVENT FORM
      ========================= */}

      {showForm && (

        <div className="event-form-section">

          <div className="event-form-heading">

            <h2>
              {editingId !== null
                ? "Edit Event"
                : "Create New Event"}
            </h2>

            <button
              type="button"
              onClick={closeForm}
              title="Close form"
            >
              <X size={20} />
            </button>

          </div>


          <form
            onSubmit={handleSubmit}
            className="event-form"
          >

            <div className="event-form-grid">

              {/* Event Name */}
              <label>
                Event Name

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter event name"
                  required
                />

              </label>


              {/* Category */}
              <label>
                Category

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option value="Technology">
                    Technology
                  </option>

                  <option value="Music">
                    Music
                  </option>

                  <option value="Business">
                    Business
                  </option>

                  <option value="Sports">
                    Sports
                  </option>

                  <option value="Education">
                    Education
                  </option>

                  <option value="Art">
                    Art
                  </option>

                </select>

              </label>


              {/* Event Date */}
              <label>
                Event Date

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min="2026-11-30"
                  required
                />

              </label>


              {/* Location */}
              <label>
                Location

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Enter event location"
                  required
                />

              </label>


              {/* Ticket Price */}
              <label>
                Ticket Price (₹)

                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Enter ticket price"
                  min="0"
                  required
                />

              </label>


              {/* Image URL */}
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


            {/* Form Actions */}
            <div className="event-form-actions">

              <button
                type="button"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button type="submit">

                {editingId !== null
                  ? "Save Changes"
                  : "Create Event"}

              </button>

            </div>

          </form>

        </div>

      )}


      {/* =========================
          MANAGE EVENTS TABLE
      ========================= */}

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

                <th>Actions</th>

              </tr>

            </thead>


            <tbody>

              {events.map((event) => (

                <tr key={event.id}>

                  <td>{event.title}</td>

                  <td>{event.date}</td>

                  <td>
                    <MapPin size={14} />

                    {event.location}
                  </td>

                  <td>
                    {event.tickets || 0}
                  </td>

                  <td>
                    ₹{(
                      Number(event.revenue) || 0
                    ).toLocaleString("en-IN")}
                  </td>

                  <td>

                    <span className="organizer-status">
                      {event.status || "Upcoming"}
                    </span>

                  </td>

                  <td>

                    <div className="event-actions">

                      {/* Edit Button */}
                      <button
                        type="button"
                        className="edit-event-btn"
                        onClick={() => handleEdit(event)}
                        title="Edit event"
                      >
                        <Pencil size={16} />
                      </button>


                      {/* Delete Button */}
                      <button
                        type="button"
                        className="delete-event-btn"
                        onClick={() => handleDelete(event.id)}
                        title="Delete event"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>


          {/* Empty State */}
          {events.length === 0 && (

            <p className="no-organizer-events">
              No events created yet.
              Click Create Event to get started.
            </p>

          )}

        </div>

      </div>

    </main>

  );

}

export default OrganizerDashboard;
