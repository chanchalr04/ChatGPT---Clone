import React from "react";

const navItems = [
  { id: "auth", label: "Login / Signup" },
  { id: "doctors", label: "Doctors" },
  { id: "appointments", label: "Appointments" },
  { id: "records", label: "Patient Records" },
  { id: "admin", label: "Admin Dashboard" }
];

export const AppHeader = ({ activeTab, onTabChange }) => (
  <header className="app-header">
    <div>
      <p className="eyebrow">Hospital Management System</p>
      <h1>CareFlow Control Center</h1>
      <p className="subtle">
        A beginner-friendly dashboard for managing doctors, appointments, and patient data.
      </p>
    </div>
    <nav className="tab-nav">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={activeTab === item.id ? "tab active" : "tab"}
          onClick={() => onTabChange(item.id)}
          type="button"
        >
          {item.label}
        </button>
      ))}
    </nav>
  </header>
);
