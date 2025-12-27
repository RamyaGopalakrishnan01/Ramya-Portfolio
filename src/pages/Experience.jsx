import React from "react";
import "./Experience.css";

const experiences = [
  {
    title: "Secretary – Rotaract Club",
    duration: "2025-2026",
    details: [
      "Managing official documentation and records of the club",
      "Coordinating communication between members and leadership",
      "Supporting planning and execution of club activities",
      "Ensuring smooth internal operations and follow-ups",
      "Strengthened leadership, organization, communication, and problem-solving skills",
    ],
  },
  {
    title: "Professional Service Director – Rotaract Club",
    duration: "2024-2025",
    details: [
      "Led professional service initiatives and projects",
      "Headed various project under professional service",
      "Coordinated teams and timelines for successful execution",
      "Received Best Project Award",
      "Developed leadership, planning, and team management skills",
    ],
  },
  {
    title: "Content Development Intern – Inspire Solutions",
    duration: "3 Months Stipend-based Remote Internship",
    details: [
      "Developed thousands of content entries for mobile apps in JSON format",
      "Worked on recipe and devotional apps",
      "Performed data cleaning, validation, and structuring",
      "Delivered clean, production-ready datasets for app deployment",
      "Enhanced technical and data-handling skills",
    ],
  },
];

export default function Experience() {
  return (
    <section className="experience-page">
      <h1 className="experience-title">Experience</h1>
      <p className="experience-intro">
        Here’s a summary of my professional and leadership experiences, showing my problem-solving, data-handling, and project management skills.
      </p>

      <div className="experience-grid">
        {experiences.map((exp, idx) => (
          <div key={idx} className="experience-card">
            <h3>{exp.title}</h3>
            <span className="duration">{exp.duration}</span>
            <ul>
              {exp.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
