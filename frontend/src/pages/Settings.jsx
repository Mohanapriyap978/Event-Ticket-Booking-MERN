
import React, { useState } from "react";

import {
  User,
  Mail,
  Phone,
  Lock,
  Bell,
  Save,
  Settings as SettingsIcon
} from "lucide-react";

import "./Settings.css";

function Settings() {

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [notifications, setNotifications] = useState({
    email: true,
    booking: true,
    updates: false
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handlePasswordChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (
      password.newPassword &&
      password.newPassword !== password.confirmPassword
    ) {
      setMessage("New passwords do not match!");
      return;
    }

    if (
      password.newPassword &&
      !password.current
    ) {
      setMessage("Enter your current password first.");
      return;
    }

    setMessage("Settings saved successfully!");

    setPassword({
      current: "",
      newPassword: "",
      confirmPassword: ""
    });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked
    });
  };

  return (
    <main className="settings-page">

      {/* Heading */}
      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and preferences.</p>
        </div>

        <div className="settings-heading-icon">
          <SettingsIcon size={25} />
        </div>
      </div>

      <form onSubmit={handleSave}>

        {/* Profile Settings */}
        <section className="settings-card">

          <div className="settings-section-heading">
            <User size={21} />
            <div>
              <h2>Profile Information</h2>
              <p>Update your personal details.</p>
            </div>
          </div>

          <div className="settings-form-grid">

            <div className="settings-field">
              <label>Full Name</label>

              <div className="settings-input">
                <User size={17} />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={profile.name}
                  onChange={handleProfileChange}
                />
              </div>
            </div>

            <div className="settings-field">
              <label>Email Address</label>

              <div className="settings-input">
                <Mail size={17} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={profile.email}
                  onChange={handleProfileChange}
                />
              </div>
            </div>

            <div className="settings-field">
              <label>Phone Number</label>

              <div className="settings-input">
                <Phone size={17} />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={profile.phone}
                  onChange={handleProfileChange}
                />
              </div>
            </div>

          </div>

        </section>

        {/* Password Settings */}
        <section className="settings-card">

          <div className="settings-section-heading">
            <Lock size={21} />
            <div>
              <h2>Change Password</h2>
              <p>Update your account password.</p>
            </div>
          </div>

          <div className="settings-form-grid">

            <div className="settings-field">
              <label>Current Password</label>
              <input
                type="password"
                name="current"
                placeholder="Enter current password"
                value={password.current}
                onChange={handlePasswordChange}
              />
            </div>

            <div className="settings-field">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                placeholder="Enter new password"
                value={password.newPassword}
                onChange={handlePasswordChange}
              />
            </div>

            <div className="settings-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm new password"
                value={password.confirmPassword}
                onChange={handlePasswordChange}
              />
            </div>

          </div>

        </section>

        {/* Notification Settings */}
        <section className="settings-card">

          <div className="settings-section-heading">
            <Bell size={21} />
            <div>
              <h2>Notifications</h2>
              <p>Manage your notification preferences.</p>
            </div>
          </div>

          <div className="notification-options">

            <label className="notification-item">
              <div>
                <strong>Email Notifications</strong>
                <p>Receive updates through email.</p>
              </div>

              <input
                type="checkbox"
                name="email"
                checked={notifications.email}
                onChange={handleNotificationChange}
              />
            </label>

            <label className="notification-item">
              <div>
                <strong>Booking Notifications</strong>
                <p>Get updates about your bookings.</p>
              </div>

              <input
                type="checkbox"
                name="booking"
                checked={notifications.booking}
                onChange={handleNotificationChange}
              />
            </label>

            <label className="notification-item">
              <div>
                <strong>Event Updates</strong>
                <p>Receive announcements about events.</p>
              </div>

              <input
                type="checkbox"
                name="updates"
                checked={notifications.updates}
                onChange={handleNotificationChange}
              />
            </label>

          </div>

        </section>

        {/* Save Settings */}
        {message && (
          <p className="settings-message" role="status">
            {message}
          </p>
        )}

        <button type="submit" className="save-settings-btn">
          <Save size={18} />
          Save Settings
        </button>

      </form>

    </main>
  );
}

export default Settings;
