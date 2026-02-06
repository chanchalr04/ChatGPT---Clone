import React, { useEffect, useState } from "react";
import { InfoCard } from "../components/InfoCard.jsx";
import { apiRequest } from "../api/client.js";

export const AdminPage = ({ token }) => {
  const [overview, setOverview] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      return;
    }

    const loadOverview = async () => {
      try {
        const data = await apiRequest("/admin/overview", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOverview(data);
      } catch (err) {
        setError(err.message);
      }
    };

    loadOverview();
  }, [token]);

  return (
    <InfoCard title="Admin dashboard overview">
      {!token && <p className="muted">Log in as an admin to view system totals.</p>}
      {error && <p className="error">{error}</p>}
      {overview && (
        <div className="stats">
          <div>
            <p className="stat-label">Total users</p>
            <p className="stat-value">{overview.totalUsers}</p>
          </div>
          <div>
            <p className="stat-label">Total doctors</p>
            <p className="stat-value">{overview.totalDoctors}</p>
          </div>
          <div>
            <p className="stat-label">Total appointments</p>
            <p className="stat-value">{overview.totalAppointments}</p>
          </div>
          <div>
            <p className="stat-label">Total patients</p>
            <p className="stat-value">{overview.totalPatients}</p>
          </div>
        </div>
      )}
      {!overview && token && !error && (
        <p className="muted">No metrics yet. Create data to see the summary.</p>
      )}
    </InfoCard>
  );
};
