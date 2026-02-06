import React, { useEffect, useState } from "react";
import { InfoCard } from "../components/InfoCard.jsx";
import { apiRequest } from "../api/client.js";

export const AppointmentsPage = ({ token }) => {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ doctorId: "", date: "", reason: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAppointments = async () => {
    if (!token) {
      return;
    }

    try {
      const data = await apiRequest("/appointments/me", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await apiRequest("/appointments", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          doctorId: form.doctorId,
          date: new Date(form.date).toISOString(),
          reason: form.reason
        })
      });
      setMessage("Appointment booked successfully.");
      setForm({ doctorId: "", date: "", reason: "" });
      loadAppointments();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <InfoCard title="Book an appointment">
      {!token && <p className="muted">Log in as a patient to book appointments.</p>}
      {token && (
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Doctor ID
            <input
              type="text"
              value={form.doctorId}
              onChange={(event) => setForm({ ...form, doctorId: event.target.value })}
              placeholder="Paste the doctor record id"
              required
            />
          </label>
          <label>
            Appointment date
            <input
              type="datetime-local"
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
              required
            />
          </label>
          <label>
            Reason for visit
            <textarea
              rows="3"
              value={form.reason}
              onChange={(event) => setForm({ ...form, reason: event.target.value })}
              required
            />
          </label>
          <button className="primary" type="submit">
            Book appointment
          </button>
          {message && <p className="success">{message}</p>}
          {error && <p className="error">{error}</p>}
        </form>
      )}
      {appointments.length > 0 && (
        <div className="list">
          {appointments.map((appointment) => (
            <article key={appointment._id} className="list-item">
              <div>
                <h4>{appointment.doctorId?.name || "Doctor"}</h4>
                <p className="muted">
                  {new Date(appointment.date).toLocaleString()} · {appointment.status}
                </p>
              </div>
              <p>{appointment.reason}</p>
            </article>
          ))}
        </div>
      )}
    </InfoCard>
  );
};
