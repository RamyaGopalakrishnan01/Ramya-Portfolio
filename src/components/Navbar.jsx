// src/components/Navbar.jsx
import React, { useState } from "react";
import HamburgerMenu from "./HamburgerMenu";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <button className="hamburger" onClick={() => setOpen(true)}>
          ☰
        </button>
        <span className="brand">Ramya Gopalakrishnan</span>
      </nav>

      <HamburgerMenu isOpen={open} closeMenu={() => setOpen(false)} />
    </>
  );
};

export default Navbar;
