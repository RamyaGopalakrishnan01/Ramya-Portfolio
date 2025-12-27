import React from "react";
import "./Services.css";

const services = [
  "Data Cleaning & Preparation",
  "Excel-Based Analysis",
  "SQL Data Analysis",
  "Power BI Dashboards",
  "Exploratory Data Analysis",
];

export default function Services() {
  return (
    <section className="services-page">
      <h1 className="services-title">What I Offer</h1>
      <p className="services-intro">
        Here are the key services I provide as a Data Analyst to turn raw data into actionable insights.
      </p>

      <div className="services-grid">
        {services.map((service, idx) => (
          <div key={idx} className="service-card">
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}

