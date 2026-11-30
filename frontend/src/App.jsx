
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
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ExploreEvents from "./pages/ExploreEvents";
import EventDetails from "./pages/EventDetails";

import { BookingProvider } from "./context/BookingContext";

import "./App.css";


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

          {/* Event Details */}
          <Route
            path="/event/:id"
            element={<EventDetails />}
          />

          {/* Organizers */}
          <Route
            path="/organizers"
            element={
              <main className="dashboard">
                <h1>Organizers</h1>
                <p>Manage your event organizers.</p>
              </main>
            }
          />

          {/* Analytics */}
          <Route
            path="/analytics"
            element={
              <main className="dashboard">
                <h1>Analytics</h1>
                <p>Track your event performance.</p>
              </main>
            }
          />

          {/* Settings */}
          <Route
            path="/settings"
            element={
              <main className="dashboard">
                <h1>Settings</h1>
                <p>Manage your account settings.</p>
              </main>
            }
          />

        </Routes>

      </div>
    </div>
  );
}


function App() {

  return (
    <BookingProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </BookingProvider>
  );

}

export default App;
