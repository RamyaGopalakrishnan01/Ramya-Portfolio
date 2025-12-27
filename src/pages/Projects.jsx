import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Fresher Data Analyst Job Market Analysis",
    description: [
      "Manually collected 150 real Data Analyst job postings",
      "Cleaned and structured raw job market data",
      "Identified fresher-friendly roles (0–1 years experience)",
      "Built an interactive Power BI dashboard",
      "Found that only 36% of roles are truly fresher-friendly",
      "Bengaluru, Remote, and Hyderabad were top hiring locations",
    ],
    tools: ["Excel", "SQL", "Power BI"],
  },
  {
    title: "Real-World Bakery Sales Analysis",
    description: [
      "Analyzed one full month of real sales data from a running bakery",
      "Cleaned and structured raw sales records",
      "Identified top-selling products and slow-moving items",
      "Studied daily sales and customer demand trends",
      "Insights supported gradual business growth",
    ],
    tools: ["Excel", "SQL", "Power BI"],
  },
  {
    title: "Tamil Nadu Road Accident Analysis (2022)",
    description: [
      "Collected official accident data from government websites",
      "Cleaned and structured large public datasets",
      "Analyzed accident trends by location and frequency",
      "Identified high-risk regions and recurring patterns",
      "Insights useful for road safety awareness and planning",
    ],
    tools: ["Excel", "SQL", "Power BI"],
  },
];

export default function Projects() {
  return (
    <section className="projects-page">
      <h1 className="projects-title">Projects</h1>
      <p className="projects-intro">
        These projects are built using real-world data, focusing on practical problem-solving, clean analysis, and meaningful insights.
      </p>

      <div className="projects-grid">
        {projects.map((p, idx) => (
          <div key={idx} className="project-card">
            <h3>{p.title}</h3>
            <ul>
              {p.description.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
            <div className="tools">
              {p.tools.map((tool, i) => (
                <span key={i} className="tool-pill">{tool}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

