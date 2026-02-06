import React from "react";

export const InfoCard = ({ title, children }) => (
  <section className="card">
    <h3>{title}</h3>
    <div className="card-body">{children}</div>
  </section>
);
