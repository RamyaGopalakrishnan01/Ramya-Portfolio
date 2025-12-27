// src/components/HamburgerMenu.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./HamburgerMenu.css";

const HamburgerMenu = ({ isOpen, closeMenu }) => {
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
    closeMenu();
  };

  return (
    <div className={`menu-overlay ${isOpen ? "open" : ""}`}>
      <ul>
        <li onClick={() => goTo("/")}>Home</li>
        <li onClick={() => goTo("/about")}>About Me</li>
        <li onClick={() => goTo("/projects")}>Projects</li>
        <li onClick={() => goTo("/experience")}>Experience</li>
        <li onClick={() => goTo("/services")}>What I Offer</li>
        <li onClick={() => goTo("/resume")}>Resume</li>
        <li onClick={() => goTo("/contact")}>Contact</li>

        <li>
          <a
            href="#"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </div>
  );
};

export default HamburgerMenu;
