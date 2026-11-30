
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import "./CreateEvent.css";

const CreateEvent = () => {
  const navigate = useNavigate();
  const { addEvent } = useEvents();

  const [form, setForm] = useState({
    title: "",
    category: "Technology",
    date: "",
    location: "",
    price: "",
    image: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.date ||
      !form.location.trim() ||
      form.price === ""
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (Number(form.price) < 0) {
      setError("Ticket price cannot be negative.");
      return;
    }

    const eventData = {
      ...form,
      title: form.title.trim(),
      location: form.location.trim(),
      price: Number(form.price),
      date: new Date(form.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
      tickets: 0,
      revenue: 0,
      status: "Upcoming",
    };

    addEvent(eventData);

    // Redirect to organizer dashboard after creating
    navigate("/organizer");
  };

  return (
    <div className="create-event-page">
      <div className="create-event-container">
        <div className="create-event-header">
          <h1>Create New Event</h1>
          <p>Enter your event details to publish your event.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="create-event-grid">
            <label>
              Event Name *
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
              Category *
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="Technology">Technology</option>
                <option value="Music">Music</option>
                <option value="Business">Business</option>
                <option value="Sports">Sports</option>
                <option value="Education">Education</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label>
              Event Date *
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </label>

            <label>
              Location *
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Enter event location"
                required
              />
            </label>

            <label>
              Ticket Price (₹) *
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="0"
                placeholder="Enter ticket price"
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
                placeholder="Paste image URL"
              />
            </label>
          </div>

          {error && <p className="create-event-error">{error}</p>}

          <div className="create-event-actions">
            <button
              type="button"
              className="create-event-cancel"
              onClick={() => navigate("/organizer")}
            >
              Cancel
            </button>

            <button type="submit" className="create-event-submit">
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
