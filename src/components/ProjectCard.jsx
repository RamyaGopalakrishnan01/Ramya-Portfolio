// src/components/ProjectCard.jsx
import React from "react";
import "./ProjectCard.css";

const ProjectCard = ({ title, description, tools }) => {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <span>{tools}</span>
    </div>
  );
};

export default ProjectCard;
