import React, { useEffect, useState } from "react";
import { InfoCard } from "../components/InfoCard.jsx";
import { apiRequest } from "../api/client.js";

export const DoctorsPage = ({ token }) => {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      return;
    }

    const loadDoctors = async () => {
      try {
        const data = await apiRequest("/doctors", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctors(data);
      } catch (err) {
        setError(err.message);
      }
    };

    loadDoctors();
  }, [token]);

  return (
    <InfoCard title="Doctor listing">
      {!token && <p className="muted">Log in to view available doctors.</p>}
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {doctors.map((doctor) => (
          <article key={doctor._id} className="mini-card">
            <h4>{doctor.name}</h4>
            <p className="muted">{doctor.specialty}</p>
            <p>{doctor.department}</p>
            {doctor.availability?.length ? (
              <ul>
                {doctor.availability.map((slot) => (
                  <li key={slot.day}>
                    {slot.day}: {slot.slots.join(", ")}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">Availability not published yet.</p>
            )}
          </article>
        ))}
      </div>
    </InfoCard>
  );
};
