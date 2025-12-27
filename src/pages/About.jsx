import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-page">
      <h1>About Me</h1>

      <p className="about-intro">
        I’m a Data Analyst who enjoys turning messy, real-world data into clear
        insights. I don’t just analyze numbers - I connect patterns, question
        assumptions, and look for what actually matters.
      </p>

      <h2 className="perks-title">Perks of Hiring Me</h2>

      <div className="perks-list">
        <div className="perk-card">
          I don’t stop at surface-level insights - I dig until the data actually
          explains the “why”.
        </div>

        <div className="perk-card">
          I connect insights across projects instead of treating each dataset
          like an isolated task.
        </div>

        <div className="perk-card">
          I adapt fast when the data changes direction - no ego, only logic.
        </div>

        <div className="perk-card">
          I care about clarity: clean data, clean visuals, clean conclusions.
        </div>

        <div className="perk-card">
          When I’m not analyzing data, I’m baking or crocheting - both teach
          patience, consistency, and attention to detail.
        </div>
      </div>

      <p className="about-footer">
        I’m also actively involved in the Rotaract Club, where leadership roles
        strengthened my communication, organization, and decision-making
        skills.
      </p>
    </section>
  );
}

export default About;
