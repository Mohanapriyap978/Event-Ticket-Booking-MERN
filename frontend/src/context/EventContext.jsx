
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import API from "../services/api";

const EventContext = createContext();

// Authentication configuration
const getAuthConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("eventease_token")}`,
  },
});

// Convert image path into a usable frontend URL
const getImageUrl = (image) => {
  if (!image || typeof image !== "string") {
    return "";
  }

  // Handle locally uploaded images
  if (image.startsWith("/uploads/")) {
    return `https://event-ticket-booking-mern-hlg1.onrender.com/${image}`;
  }

  // Handle relative uploads path without leading slash
  if (image.startsWith("uploads/")) {
    return `https://event-ticket-booking-mern-hlg1.onrender.com//${image}`;
  }

  // Already an absolute URL
  return image;
};

// Convert MongoDB event into frontend event format
const formatEvent = (event) => {
  const soldTickets =
    Number(event.totalTickets || 0) -
    Number(event.availableTickets || 0);

  return {
    ...event,

    // MongoDB ID
    id: event._id,

    // Image URL
    image: getImageUrl(event.image),

    // Backend and frontend field mapping
    location: event.venue,

    // Ticket information
    tickets: soldTickets,
    revenue: soldTickets * Number(event.price || 0),

    // Ticket availability
    availableTickets: Number(event.availableTickets || 0),
    totalTickets: Number(event.totalTickets || 0),

    // Display status
    status:
      event.status?.charAt(0).toUpperCase() +
      event.status?.slice(1),
  };
};

// Convert frontend form data into backend format
const prepareEventData = (event) => {
  const {
    id,
    _id,
    location,
    venue,
    tickets,
    revenue,
    organizer,
    availableTickets,
    createdAt,
    updatedAt,
    ...rest
  } = event;

  return {
    ...rest,
    image: getImageUrl(event.image),
    venue: venue || location,
    totalTickets: Number(
      event.totalTickets ?? event.tickets
    ),
  };
};

export function EventProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all events from MongoDB
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/events");

      const fetchedEvents = response.data.events || [];

      setEvents(fetchedEvents.map(formatEvent));

       
      // const response = await API.get("/events");

      // console.log("API RESPONSE:", response);
      // console.log("RESPONSE DATA:", response.data);
      // console.log("EVENTS:", response.data.events);

      // const fetchedEvents = response.data.events || [];

      // setEvents(fetchedEvents.map(formatEvent));

      // console.log("EVENTS LOADED:", fetchedEvents.length);

    } catch (err) {
      console.error("Fetch Events Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to fetch events from server."
      );

    } finally {
      setLoading(false);
    }
  };

  // Fetch events when application loads
  useEffect(() => {
    fetchEvents();
  }, []);

  // Add event to MongoDB
  const addEvent = async (event) => {
    try {
      const response = await API.post(
        "/events",
        prepareEventData(event),
        getAuthConfig()
      );

      const newEvent = formatEvent(response.data.event);

      setEvents((previous) => [
        ...previous,
        newEvent,
      ]);

      return newEvent;

    } catch (err) {
      console.error("Add Event Error:", err);
      throw err;
    }
  };

  // Update event in MongoDB
  const updateEvent = async (id, updatedEvent) => {
    try {
      const response = await API.put(
        `/events/${id}`,
        prepareEventData(updatedEvent),
        getAuthConfig()
      );

      const updated = formatEvent(response.data.event);

      setEvents((previous) =>
        previous.map((event) =>
          String(event.id) === String(id)
            ? updated
            : event
        )
      );

      return updated;

    } catch (err) {
      console.error("Update Event Error:", err);
      throw err;
    }
  };

  // Delete event from MongoDB
  const deleteEvent = async (id) => {
    try {
      await API.delete(
        `/events/${id}`,
        getAuthConfig()
      );

      setEvents((previous) =>
        previous.filter(
          (event) => String(event.id) !== String(id)
        )
      );

    } catch (err) {
      console.error("Delete Event Error:", err);
      throw err;
    }
  };

  // Refresh events
  const resetEvents = () => {
    fetchEvents();
  };

  return (
    <EventContext.Provider
      value={{
        events,
        loading,
        error,
        fetchEvents,
        addEvent,
        updateEvent,
        deleteEvent,
        resetEvents,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);

  if (!context) {
    throw new Error(
      "useEvents must be used inside EventProvider"
    );
  }

  return context;
}
