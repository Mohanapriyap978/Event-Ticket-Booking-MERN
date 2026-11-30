
import React, {
  createContext,
  useContext,
  useState
} from "react";

const BookingContext = createContext(null);

const initialBookings = [
  {
    id: "EVT001",
    eventId: 1,
    event: "Tech Innovation Summit",
    date: "12 Dec 2026",
    location: "Coimbatore",
    tickets: 2,
    amount: 998,
    status: "Confirmed"
  },
  {
    id: "EVT002",
    eventId: 2,
    event: "Music Fest 2026",
    date: "18 Dec 2026",
    location: "Chennai",
    tickets: 1,
    amount: 799,
    status: "Confirmed"
  }
];

export function BookingProvider({ children }) {

  const [bookings, setBookings] = useState(initialBookings);

  const addBooking = (event, quantity) => {

    if (
      !event ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 10
    ) {
      throw new Error("Invalid booking details.");
    }

    const price = Number(event.price);

    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Invalid ticket price.");
    }

    const newBooking = {
      id: `EVT${Date.now()}`,
      eventId: event.id,
      event: event.title,
      category: event.category || "General",
      date: event.date,
      location: event.location,
      tickets: quantity,
      amount: price * quantity,
      status: "Confirmed"
    };

    setBookings((previous) => [
      ...previous,
      newBooking
    ]);

    return newBooking;
  };

  // Cancel booking
  const cancelBooking = (bookingId) => {

    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );

  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        addBooking,
        cancelBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {

  const context = useContext(BookingContext);

  if (!context) {
    throw new Error(
      "useBookings must be used inside BookingProvider"
    );
  }

  return context;
}
