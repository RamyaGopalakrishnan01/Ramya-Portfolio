// src/components/Background.jsx
import React from "react";
import "./Background.css";

const Background = () => {
  return (
    <div className="background">
      <div className="grid-layer"></div>

      {[...Array(25)].map((_, i) => (
        <span key={i} className="floating-node"></span>
      ))}
    </div>
  );
};

export default Background;
