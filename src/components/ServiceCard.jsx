// src/components/ServiceCard.jsx
import React from "react";
import "./ServiceCard.css";

const ServiceCard = ({ title }) => {
  return (
    <div className="service-card">
      <h4>{title}</h4>
    </div>
  );
};

export default ServiceCard;
