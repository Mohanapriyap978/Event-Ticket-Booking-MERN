
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import MyBookings from "./pages/MyBookings";
import SignIn from "./pages/Signin";
import SignUp from "./pages/SignUp";
import ExploreEvents from "./pages/ExploreEvents";
import EventDetails from "./pages/EventDetails";
import TicketBooking from "./pages/TicketBooking";
import { BookingProvider } from "./context/BookingContext";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import "./App.css";
import { EventProvider } from "./context/EventContext";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import CreateEvent from "./pages/CreateEvent";

function AppLayout() {

  const location = useLocation();

  // Hide Navbar and Sidebar on authentication pages
  const isAuthPage =
    location.pathname === "/signin" ||
    location.pathname === "/signup";

  return (
    <div className="app">

      {!isAuthPage && <Navbar />}

      <div className="app-layout">

        {!isAuthPage && <Sidebar />}

        <Routes>

          {/* Dashboard */}
          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* Authentication */}
          <Route
            path="/signin"
            element={<SignIn />}
          />

          <Route
            path="/signup"
            element={<SignUp />}
          />

          <Route
            path="/create-event"
            element={<CreateEvent />}
          />

          <Route
            path="/organizer"
            element={<OrganizerDashboard />}
          />

          {/* Bookings */}
          <Route
            path="/bookings"
            element={<MyBookings />}
          />

          {/* Explore Events */}
          <Route
            path="/explore"
            element={<ExploreEvents />}
          />

          <Route
            path="/book/:id"
            element={<TicketBooking />}
          />

          {/* Event Details */}
          <Route
            path="/event/:id"
            element={<EventDetails />}
          />

          {/* Organizers */}
          <Route
            path="/organizers"
            element={<OrganizerDashboard />}
          />

          {/* Analytics */}
          <Route
            path="/analytics"
            element={<Analytics />}
           />

          {/* Settings */}
          <Route
             path="/settings"
             element={<Settings />}
          />
        </Routes>

      </div>
    </div>
  );
}


function App() {
  return (
    <EventProvider>
      <BookingProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </BookingProvider>
    </EventProvider>
  );
}

export default App;


