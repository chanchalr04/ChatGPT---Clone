import React, { useEffect, useState } from "react";
import { InfoCard } from "../components/InfoCard.jsx";
import { apiRequest } from "../api/client.js";

export const RecordsPage = ({ token }) => {
  const [record, setRecord] = useState(null);
  const [form, setForm] = useState({ notes: "", medications: "", allergies: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadRecord = async () => {
    if (!token) {
      return;
    }

    try {
      const data = await apiRequest("/records/me", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecord(data);
      setForm({
        notes: data.notes || "",
        medications: (data.medications || []).join(", "),
        allergies: (data.allergies || []).join(", ")
      });
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadRecord();
  }, [token]);

  const handleSave = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        notes: form.notes,
        medications: form.medications.split(",").map((item) => item.trim()).filter(Boolean),
        allergies: form.allergies.split(",").map((item) => item.trim()).filter(Boolean)
      };
      const data = await apiRequest("/records/me", {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      setRecord(data);
      setMessage("Record saved.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <InfoCard title="Patient records">
      {!token && <p className="muted">Log in as a patient to manage your records.</p>}
      {token && (
        <form className="form" onSubmit={handleSave}>
          <label>
            Clinical notes
            <textarea
              rows="4"
              value={form.notes}
              onChange={(event) => setForm({ ...form, notes: event.target.value })}
            />
          </label>
          <label>
            Medications (comma separated)
            <input
              type="text"
              value={form.medications}
              onChange={(event) => setForm({ ...form, medications: event.target.value })}
            />
          </label>
          <label>
            Allergies (comma separated)
            <input
              type="text"
              value={form.allergies}
              onChange={(event) => setForm({ ...form, allergies: event.target.value })}
            />
          </label>
          <button className="primary" type="submit">
            Save record
          </button>
          {message && <p className="success">{message}</p>}
          {error && <p className="error">{error}</p>}
        </form>
      )}
      {record && (
        <div className="summary">
          <p className="muted">Last updated: {new Date(record.updatedAt).toLocaleString()}</p>
        </div>
      )}
    </InfoCard>
  );
};
