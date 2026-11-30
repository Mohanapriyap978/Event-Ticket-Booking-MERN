
import React, { createContext, useContext, useState } from "react";

const EventContext = createContext();

const initialEvents = [
  {
    id: 1,
    title: "Tech Innovation Summit",
    category: "Technology",
    date: "December 15, 2026",
    location: "Coimbatore",
    price: 499,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
    tickets: 120,
    revenue: 59880,
    status: "Upcoming"
  },
  {
    id: 2,
    title: "Music Festival",
    category: "Music",
    date: "December 20, 2026",
    location: "Chennai",
    price: 799,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea",
    tickets: 85,
    revenue: 67915,
    status: "Upcoming"
  },
  {
    id: 3,
    title: "Startup Conference",
    category: "Business",
    date: "December 25, 2026",
    location: "Bangalore",
    price: 599,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865",
    tickets: 60,
    revenue: 35940,
    status: "Upcoming"
  }
];

export function EventProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);

  const addEvent = (event) => {
    const newEvent = {
      ...event,
      id: Date.now(),
      tickets: 0,
      revenue: 0,
      status: "Upcoming"
    };

    setEvents((previous) => [...previous, newEvent]);
  };

  const updateEvent = (id, updatedEvent) => {
    setEvents((previous) =>
      previous.map((event) =>
        event.id === id
          ? { ...event, ...updatedEvent }
          : event
      )
    );
  };

  const deleteEvent = (id) => {
    setEvents((previous) =>
      previous.filter((event) => event.id !== id)
    );
  };

  return (
    <EventContext.Provider
      value={{ events, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);

  if (!context) {
    throw new Error("useEvents must be used inside EventProvider");
  }

  return context;
}
